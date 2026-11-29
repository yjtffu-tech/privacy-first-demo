/**
 * Copy the 14 FFmpeg video tools from omnitools-upstream into the migrated
 * component tree. One-off migration script; safe to re-run (overwrites copies).
 *
 * Source copyright: MIT (c) 2026 FirstLink AI — preserved in THIRD_PARTY_NOTICES.md.
 * FFmpeg core is GPL-2.0-or-later — see THIRD_PARTY_NOTICES.md for attribution.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const omni = path.resolve(root, '..', 'omnitools-upstream')

const SLUGS = [
  'trim-video', 'merge-videos', 'crop-video', 'rotate-video', 'flip-video',
  'resize-video', 'loop-video', 'change-video-volume', 'change-video-speed',
  'add-audio-to-video', 'add-image-to-video', 'add-text-to-video',
  'video-converter', 'video-to-gif',
]

const IMPORT_MAP = {
  '@/components/tool/panel': '@/components/migrated/tool/panel',
  '@/components/tool/file-dropzone': '@/components/migrated/tool/file-dropzone',
  '@/components/ui/button': '@/components/migrated/ui/button',
  '@/components/ui/badge': '@/components/migrated/ui/badge',
  '@/components/ui/input': '@/components/migrated/ui/input',
  '@/components/ui/label': '@/components/migrated/ui/label',
  '@/components/ui/select': '@/components/migrated/ui/select',
  '@/components/ui/slider': '@/components/migrated/ui/slider',
  '@/lib/download': '@/lib/migrated/download',
  '@/lib/utils': '@/lib/migrated/utils',
  '../_shared/use-ffmpeg': '@/components/migrated/shared/use-ffmpeg',
  '../_shared/video-workbench': '@/components/migrated/shared/video-workbench',
  '../_shared/engine-status': '@/components/migrated/shared/engine-status',
  './use-ffmpeg': '@/components/migrated/shared/use-ffmpeg',
  './engine-status': '@/components/migrated/shared/engine-status',
  './range-slider': '@/components/migrated/shared/range-slider',
  './time': '@/components/migrated/shared/time',
}

function rewrite(src) {
  let out = src.replace(/from\s+(['"])([^'"]+)\1/g, (full, quote, spec) => {
    const mapped = IMPORT_MAP[spec]
    return mapped ? `from ${quote}${mapped}${quote}` : full
  })
  // Tailwind theme uses destructive, not danger
  out = out.replace(/\btext-danger\b/g, 'text-destructive')
  out = out.replace(/\bborder-danger\b/g, 'border-destructive')
  out = out.replace(/\bbg-danger\b/g, 'bg-destructive')
  // Red line 8: no absolute privacy claims. The engine still comes from a CDN.
  out = out.replace(/Your\s+files never leave this device\./gi, 'Files are not uploaded to our servers.')
  out = out.replace(/Your\s+video never leaves this device\./gi, 'The video is not uploaded to our servers.')
  out = out.replace(/the video\s+never leaves your browser\./gi, 'the video is not uploaded to our servers.')
  return out
}

function copy(srcRel, dstRel, transform = rewrite) {
  const src = path.join(omni, srcRel)
  const dst = path.join(root, dstRel)
  if (!fs.existsSync(src)) throw new Error(`source missing: ${srcRel}`)
  fs.mkdirSync(path.dirname(dst), { recursive: true })
  fs.writeFileSync(dst, transform(fs.readFileSync(src, 'utf8')))
  return path.relative(root, dst)
}

const written = []

// ── Shared engine layer ────────────────────────────────────────────────
written.push(copy('app/tools/_shared/use-ffmpeg.ts', 'components/migrated/shared/use-ffmpeg.ts', fixCallbackFanout))
written.push(copy('app/tools/_shared/video-workbench.tsx', 'components/migrated/shared/video-workbench.tsx'))
written.push(copy('app/tools/_shared/engine-status.tsx', 'components/migrated/shared/engine-status.tsx'))
written.push(copy('app/tools/trim-video/range-slider.tsx', 'components/migrated/shared/range-slider.tsx'))
written.push(copy('app/tools/trim-video/time.ts', 'components/migrated/shared/time.ts'))

// ── 14 tool components ─────────────────────────────────────────────────
for (const slug of SLUGS) {
  const client = fs.readdirSync(path.join(omni, 'app/tools', slug)).find((f) => f.endsWith('-client.tsx'))
  if (!client) throw new Error(`client missing for ${slug}`)
  written.push(copy(`app/tools/${slug}/${client}`, `components/migrated/tools/${slug}.tsx`))
}

console.log(`migrated ${written.length} files:`)
written.forEach((f) => console.log('  ' + f))

/**
 * The upstream hook keeps one module-level callback per event, so the last
 * mounted hook receives progress for every tool. Replace with subscriber sets
 * so concurrent/unmounted hooks cannot steal or drop events.
 */
function fixCallbackFanout(src) {
  let out = src
  out = out.replace(
    /let onRunProgress: \(p: number\) => void = \(\) => \{\};\s*let onLoadProgress: \(p: number\) => void = \(\) => \{\};/,
    `type ProgressListener = (p: number) => void
const runListeners = new Set<ProgressListener>()
const loadListeners = new Set<ProgressListener>()
function emitRun(p: number) { runListeners.forEach((fn) => fn(p)) }
function emitLoad(p: number) { loadListeners.forEach((fn) => fn(p)) }`,
  )
  out = out.replace(/onRunProgress\(Math\.round\(p \* 100\)\);/, 'emitRun(Math.round(p * 100));')
  out = out.replace(
    /onLoadProgress\(Math\.min\(99, Math\.round\(\(received \/ denom\) \* 100\)\)\);/,
    'emitLoad(Math.min(99, Math.round((received / denom) * 100)));',
  )
  out = out.replace(
    /useEffect\(\(\) => \{\s*onLoadProgress = setLoadPercent;\s*onRunProgress = setRunPercent;\s*\}, \[\]\);/,
    `useEffect(() => {
    runListeners.add(setRunPercent);
    loadListeners.add(setLoadPercent);
    return () => {
      runListeners.delete(setRunPercent);
      loadListeners.delete(setLoadPercent);
    };
  }, []);`,
  )
  if (out.includes('onRunProgress') || out.includes('onLoadProgress')) {
    throw new Error('callback fanout fix incomplete')
  }
  return rewrite(out)
}
