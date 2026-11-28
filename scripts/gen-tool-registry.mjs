/**
 * Build the 17 migrated A-layer tool registry entries from omnitools content.ts.
 * Output is appended into lib/tools-config.ts between generated markers.
 * SEO copy is rewritten to the audited, factual wording (no absolute claims).
 */
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'

const root = path.resolve(import.meta.dirname, '..')
const omniRoot = path.resolve(root, '..', 'omnitools-upstream')

const SLUGS = [
  'compress-image-size', 'image-cropper', 'exif-remover', 'qr-code', 'barcode-generator',
  'password-generator', 'uuid-generator', 'protect-pdf', 'extract-pdf-images',
  'trim-audio', 'audio-equalizer', 'reverse-audio', 'audio-mixer', 'metronome',
  'change-audio-volume', 'audio-joiner', 'gif-speed',
]

// slug -> {category, icon, formats, maxMB}
const META = {
  'compress-image-size': { category: 'image', label: 'Image Tools', icon: 'Minimize2', formats: ['.jpg', '.jpeg', '.png', '.webp'], maxMB: 50 },
  'image-cropper': { category: 'image', label: 'Image Tools', icon: 'Crop', formats: ['.jpg', '.jpeg', '.png', '.webp'], maxMB: 50 },
  'exif-remover': { category: 'image', label: 'Image Tools', icon: 'ShieldCheck', formats: ['.jpg', '.jpeg', '.png', '.webp'], maxMB: 50 },
  'qr-code': { category: 'web', label: 'Web Tools', icon: 'QrCode', formats: [], maxMB: 0 },
  'barcode-generator': { category: 'web', label: 'Web Tools', icon: 'Barcode', formats: [], maxMB: 0 },
  'password-generator': { category: 'crypto', label: 'Crypto & Security', icon: 'KeyRound', formats: [], maxMB: 0 },
  'uuid-generator': { category: 'crypto', label: 'Crypto & Security', icon: 'Fingerprint', formats: [], maxMB: 0 },
  'protect-pdf': { category: 'pdf', label: 'PDF Tools', icon: 'Lock', formats: ['.pdf'], maxMB: 100 },
  'extract-pdf-images': { category: 'pdf', label: 'PDF Tools', icon: 'Images', formats: ['.pdf'], maxMB: 100 },
  'trim-audio': { category: 'audio', label: 'Audio Tools', icon: 'Scissors', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'audio-equalizer': { category: 'audio', label: 'Audio Tools', icon: 'SlidersHorizontal', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'reverse-audio': { category: 'audio', label: 'Audio Tools', icon: 'Repeat', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'audio-mixer': { category: 'audio', label: 'Audio Tools', icon: 'Blend', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'metronome': { category: 'audio', label: 'Audio Tools', icon: 'Timer', formats: [], maxMB: 0 },
  'change-audio-volume': { category: 'audio', label: 'Audio Tools', icon: 'Volume2', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'audio-joiner': { category: 'audio', label: 'Audio Tools', icon: 'ListPlus', formats: ['.mp3', '.wav', '.ogg', '.m4a'], maxMB: 50 },
  'gif-speed': { category: 'video', label: 'Video Tools', icon: 'Gauge', formats: ['.gif'], maxMB: 50 },
}

// Names/descriptions from the omnitools registry (parsed from source).
const registrySrc = fs.readFileSync(path.join(omniRoot, 'lib/tools-registry.ts'), 'utf8')
function field(block, name) {
  const m = block.match(new RegExp(`${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`))
  return m ? m[1] : ''
}
function keywords(block) {
  const m = block.match(/keywords:\s*\[([^\]]*)\]/)
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : []
}
const regInfo = {}
for (const slug of SLUGS) {
  const idx = registrySrc.indexOf(`slug: "${slug}"`)
  if (idx < 0) throw new Error(`registry entry missing: ${slug}`)
  const start = registrySrc.lastIndexOf('{', idx)
  const end = registrySrc.indexOf('},', idx)
  const block = registrySrc.slice(start, end)
  regInfo[slug] = {
    name: field(block, 'name'),
    description: field(block, 'description'),
    keywords: keywords(block),
  }
}

// Audited wording: replace absolute/false claims with factual statements.
function clean(text) {
  return String(text)
    .replace(/Your files are processed entirely in your browser\./gi, 'File processing runs in your browser after the page loads.')
    .replace(/processed entirely in your browser/gi, 'processed in your browser')
    .replace(/everything locally on your device/gi, 'file processing in your browser')
    .replace(/never (?:leaves your device|leave your device|uploaded|logged|stored)/gi, 'not uploaded to our servers')
    .replace(/never (?:sent|transferred) to (?:a|any) server/gi, 'not uploaded to our servers')
    .replace(/no tracking(?:,)?/gi, '')
    .replace(/zero tracking/gi, '')
    .replace(/works offline/gi, 'runs in the browser after loading')
    .replace(/100% private/gi, 'browser-based')
    .replace(/100% client-side/gi, 'browser-based')
    .replace(/completely free\b/gi, 'free')
    .replace(/FreeTools tool/gi, 'tool')
    .replace(/\bFreeTools\b/gi, 'Leyun Tools')
    .replace(/\bPrivacy-First Toolbox\b/gi, 'Leyun Tools')
    .replace(/\bPrivacy-First\b/gi, 'Leyun Tools')
    .replace(/\bprivacy-first\b/gi, 'browser-based')
    .replace(/no account(?:,)? no watermark,? and no sign-up required/gi, 'no account or sign-up required')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function parseContent(slug) {
  const file = path.join(omniRoot, 'app/tools', slug, 'content.ts')
  let src = fs.readFileSync(file, 'utf8')
  src = src.replace(/^import[^\n]*\n/m, '')
  src = src.replace(/const content: ToolContent =/, 'const content =')
  src = src.replace(/export default content;?/, 'globalThis.__content = content;')
  const ctx = { globalThis: {} }
  vm.runInNewContext(src, ctx)
  return ctx.globalThis.__content
}

function jsString(s) {
  return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ') + "'"
}
function jsArray(arr) {
  return '[' + arr.map((x) => jsString(clean(x))).join(', ') + ']'
}

const entries = []
for (const slug of SLUGS) {
  const c = parseContent(slug)
  const meta = META[slug]
  const info = regInfo[slug]
  const intro = clean(c.intro)
  const shortDesc = clean(info.description || intro.split('.')[0])
  const steps = (c.steps || []).map((s) => clean(`${s.title}: ${s.body}`))
  const useCases = (c.useCases || []).map(clean)
  const faq = (c.faqs || []).map((f) => ({ question: clean(f.q), answer: clean(f.a) }))
  const kws = info.keywords.map(clean)
  // layout.tsx applies a `%s | Leyun Tools` title template; do not repeat the suffix.
  const seoTitle = `${info.name} - ${shortDesc.replace(/\.$/, '')}`
  entries.push(`  {
    id: '${slug}',
    name: ${jsString(info.name)},
    slug: '${slug}',
    category: '${meta.category}',
    categoryLabel: '${meta.label}',
    description: ${jsString(shortDesc)},
    longDescription: ${jsString(intro)},
    keywords: ${jsArray(kws)},
    icon: '${meta.icon}',
    acceptedFormats: ${jsArray(meta.formats)},
    maxFileSize: ${meta.maxMB},
    seo: {
      title: ${jsString(seoTitle)},
      metaDescription: ${jsString(intro.length > 155 ? intro.slice(0, 152) + '...' : intro)},
      h1: ${jsString(`${info.name} - Browser-Based Tool`)},
      features: ${jsArray(steps)},
      useCases: ${jsArray(useCases)},
      faq: [${faq.map((f) => `\n        { question: ${jsString(f.question)}, answer: ${jsString(f.answer)} }`).join(',')}\n      ],
    },
  }`)
}

const markerStart = '// BEGIN GENERATED MIGRATED TOOLS (scripts/gen-tool-registry.mjs)'
const markerEnd = '// END GENERATED MIGRATED TOOLS'
const configPath = path.join(root, 'lib/tools-config.ts')
let config = fs.readFileSync(configPath, 'utf8')
const block = `${markerStart}\n${entries.join(',\n')}\n${markerEnd}`
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const re = new RegExp(`${escapeRe(markerStart)}[\\s\\S]*?${escapeRe(markerEnd)}`)
if (re.test(config)) {
  config = config.replace(re, block)
} else {
  const arrayStart = config.indexOf('export const toolsConfig: Tool[] = [')
  if (arrayStart < 0) throw new Error('toolsConfig declaration not found')
  const closeIdx = config.indexOf('\n];', arrayStart)
  if (closeIdx < 0) throw new Error('toolsConfig closing marker not found')
  config = config.slice(0, closeIdx) + '\n' + block + config.slice(closeIdx)
}
fs.writeFileSync(configPath, config, 'utf8')
console.log(`generated ${entries.length} tool entries into tools-config.ts`)
