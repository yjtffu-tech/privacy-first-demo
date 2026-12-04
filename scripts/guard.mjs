/**
 * Pre-deploy guard. Run after `next build`.
 * CI sets EXPECT_INDEXABLE=1 for the public launch; FORCE_NOINDEX=1 keeps a copy hidden.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describeBuildOutput, pickPrimaryRenderedRoot } from './lib/build-output.mjs'

const root = path.resolve(import.meta.dirname, '..')
const distDir = process.env.NEXT_DIST_DIR || '.next'
const failures = []
const warnings = []

const forbiddenClaims = /\b(no tracking|zero tracking|works offline|work without an internet|100% private|100% client-side|never leaves|never leave|never uploaded|never upload|zero server uploads|no cookies|no file ever needs a network round-trip|complete privacy|ensuring complete privacy)\b/i
const placeholder = /TODO_VERIFY|FIXME_LICENSE|PLACEHOLDER_DOMAIN/
const oldDomain = /privacyfirst\.tools|freetools\.click/i
const hardAdId = /ca-pub-\d{10,}|pub-\d{10,}/
const originalRepo = /github\.com\/varundeva\/privacy-first/i

// Build scripts legitimately contain the forbidden-claim patterns inside their
// own regexes/replacement tables, so they are excluded from the claim scan.
const sourceDirs = ['app', 'components', 'lib', 'public']
const sourceExts = new Set(['.ts', '.tsx', '.mjs', '.js', '.json', '.txt', '.md'])
// Vendored upstream assets are copied byte-for-byte for self-hosting (Monaco,
// FFmpeg core). Their source text is not our site copy and must not be judged
// by our claim/placeholder rules; our own attribution files remain scanned.
const vendoredDirs = new Set(['public/monaco', 'public/ffmpeg-core'])
const attributionPaths = new Set([
  'app/credits/page.tsx',
  'THIRD_PARTY_NOTICES.md',
  'public/third-party-notices.txt',
  'README.md',
  'app/privacy-policy/page.tsx',
])

function walk(dir, out = []) {
  const full = path.join(root, dir)
  if (!fs.existsSync(full)) return out
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === distDir) continue
      if (vendoredDirs.has(rel.split(path.sep).join('/'))) continue
      walk(rel, out)
    } else if (sourceExts.has(path.extname(entry.name))) {
      out.push(rel)
    }
  }
  return out
}

const sourceFiles = sourceDirs.flatMap((dir) => walk(dir))
for (const rel of sourceFiles) {
  const text = fs.readFileSync(path.join(root, rel), 'utf8')
  const isAttribution = attributionPaths.has(rel.split(path.sep).join('/'))
  const lines = text.split('\n')
  lines.forEach((line, i) => {
    const where = `${rel}:${i + 1}`
    // FAQ question lines ask about offline use; they are not claims. Answers
    // and normal copy are still checked.
    const isQuestion = /question:\s*['"]/.test(line)
    if (forbiddenClaims.test(line) && !isAttribution && !isQuestion) failures.push(`Forbidden claim at ${where}: ${line.trim().slice(0, 120)}`)
    if (placeholder.test(line)) failures.push(`Placeholder at ${where}`)
    if (oldDomain.test(line)) failures.push(`Hardcoded legacy domain at ${where}`)
    if (hardAdId.test(line)) failures.push(`Hardcoded ad account at ${where}`)
    if (originalRepo.test(line) && !isAttribution) failures.push(`Original-author repo link at ${where}`)
    if (/\bTEMPORARY\b/.test(line)) failures.push(`TEMPORARY marker at ${where}`)
  })
}

const forceNoindex = process.env.FORCE_NOINDEX === '1'
const expectIndexable = process.env.EXPECT_INDEXABLE === '1'
if (forceNoindex && expectIndexable) {
  failures.push('FORCE_NOINDEX=1 conflicts with EXPECT_INDEXABLE=1')
}

// Legal copy that must be filled in before the site may be indexed. An indexable
// build is the moment these placeholders become a liability, so they fail the
// guard instead of shipping.
const legalPlaceholder = /\[\s*(?:Operator legal name|Governing law|Venue|Contact email|Company name|Registered address)\b[^\]]*\]|to be confirmed/i

if (expectIndexable) {
  if (forceNoindex) failures.push('Production build must not be forced to noindex')
  for (const rel of sourceFiles) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8')
    const lines = text.split('\n')
    lines.forEach((line, i) => {
      if (legalPlaceholder.test(line)) failures.push(`Legal placeholder at ${rel}:${i + 1}: ${line.trim().slice(0, 120)}`)
    })
  }
  // The rendered pages are found rather than assumed: App Router emits one file
  // per route under nested directories (server/app/tools/[category]/[slug].html),
  // and Vercel repackages them into .vercel/output/static while the build runs.
  const primaryRoot = pickPrimaryRenderedRoot(root, distDir)
  const rendered = primaryRoot ? primaryRoot.files : []
  if (primaryRoot === null || primaryRoot.htmlCount < 130) {
    failures.push(`no complete rendered HTML to guard (${primaryRoot?.htmlCount ?? 0} pages in ${primaryRoot?.name ?? 'none'}; expected >= 130)\n${describeBuildOutput(root, distDir)}`)
  }
  if (rendered.length > 0 && !rendered.some((file) => /[\\/]tools[\\/]/.test(file))) {
    warnings.push('Guard found no nested /tools/ route in the build output; the noindex scan may be incomplete')
  }
  // B-layer tools stay online with noindex on purpose, so only A-layer routes
  // are asserted indexable. The A layer is parsed out of lib/launch-layer.ts
  // with the same regex approach as scripts/gen-llms.mjs, because this script
  // runs on plain Node and cannot import the TypeScript module.
  const launchLayer = fs.readFileSync(path.join(root, 'lib/launch-layer.ts'), 'utf8')
  const readSlugArray = (name) => {
    const block = launchLayer.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\] as const`))
    if (!block) return []
    return [...block[1].matchAll(/'([^']+)'/g)].map((match) => match[1])
  }
  const indexable = new Set([...readSlugArray('A_LAYER_HOST_SLUGS'), ...readSlugArray('A_LAYER_MIGRATED_SLUGS')])
  if (indexable.size === 0) warnings.push('Guard could not read the A layer from lib/launch-layer.ts; noindex scan skipped for tool routes')

  const toolSlugOf = (rel) => {
    const parts = rel.split(/[\\/]/).filter(Boolean)
    const at = parts.indexOf('tools')
    if (at === -1 || parts.length < at + 3) return null
    const last = parts[parts.length - 1].replace(/(\.prerender-fallback)?\.(html|body|meta|rsc|xml)$/, '')
    return last && last !== 'page' ? last : (parts[parts.length - 2] ?? null)
  }

  // Three pages are intentionally noindex even in production:
  //   - /alternatives and its children: unverified comparison copy.
  //   - Next.js default 404 / _not-found: search engines should not index errors.
  const intentionallyHidden = /alternatives|_not-found|pages[\\/]404/
  // A category landing page is only indexable when enough of its tools are, so
  // /tools/date is deliberately noindex while /tools/pdf is not. The counts come
  // from the generated index, which is a plain JSON-per-line file this script can
  // read without a TypeScript loader.
  const minIndexable = Number((launchLayer.match(/MIN_INDEXABLE_TOOLS_PER_CATEGORY = (\d+)/) ?? [])[1] ?? 3)
  const categoryCounts = new Map()
  const indexSource = fs.readFileSync(path.join(root, 'lib/tool-index.generated.ts'), 'utf8')
  for (const match of indexSource.matchAll(/"slug":"([^"]+)","category":"([^"]+)"/g)) {
    const [, slug, category] = match
    const current = categoryCounts.get(category) ?? { total: 0, indexable: 0 }
    current.total += 1
    if (indexable.has(slug)) current.indexable += 1
    categoryCounts.set(category, current)
  }
  const indexableCategories = new Set(
    [...categoryCounts].filter(([, counts]) => counts.indexable >= minIndexable).map(([category]) => category),
  )
  // tools/<category>.html or .rsc — exactly one segment below /tools.
  const categorySlugOf = (rel) => {
    const parts = rel.split(/[\\/]/).filter(Boolean)
    const at = parts.indexOf('tools')
    if (at === -1 || parts.length !== at + 2) return null
    return parts[at + 1].replace(/(\.prerender-fallback)?\.(html|body|meta|rsc|xml)$/, '')
  }

  for (const file of rendered) {
    const rel = path.relative(root, file)
    if (intentionallyHidden.test(rel)) continue
    const slug = toolSlugOf(rel)
    if (slug && indexable.size > 0 && !indexable.has(slug)) continue
    const category = slug ? null : categorySlugOf(rel)
    if (category && !indexableCategories.has(category)) continue
    const text = fs.readFileSync(file, 'utf8')
    if (/noindex|TEMPORARY/i.test(text)) failures.push(`Rendered output contains noindex: ${rel}`)
  }
}

if (failures.length) {
  console.error(`guard: ${failures.length} failure(s)`)
  for (const f of failures) console.error(` - ${f}`)
  process.exit(1)
}
for (const w of warnings) console.warn(`guard warning: ${w}`)
console.log(`guard: passed (${sourceFiles.length} source files checked)`)
