/**
 * Page weight budget on built HTML (gzip). Run after `next build`.
 * Video pages get a higher allowance for future ffmpeg loaders; the core itself is lazy.
 *
 * The output directory is resolved by scripts/lib/build-output.mjs because Vercel
 * rewrites the layout into the Build Output API while the build is still running.
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { describeBuildOutput, pickPrimaryRenderedRoot } from './lib/build-output.mjs'

const root = path.resolve(import.meta.dirname, '..')
const distDir = process.env.NEXT_DIST_DIR || '.next'
const budgets = { home: 250, tool: 350, video: 500 }
// 119 tool pages + 9 categories + static pages. A candidate with a handful of
// HTML files is a partial Vercel artefact, not a complete build. Failing here
// prevents the weight gate from passing on 2 error pages.
const MIN_HTML_PAGES = 130
const failures = []

function gzipSize(file) {
  return zlib.gzipSync(fs.readFileSync(file)).length / 1024
}

const source = pickPrimaryRenderedRoot(root, distDir)
if (!source || source.htmlCount === 0) {
  console.error(`budget: no built HTML found; run \`next build\` first\n${describeBuildOutput(root, distDir)}`)
  process.exit(1)
}
if (source.htmlCount < MIN_HTML_PAGES) {
  console.error(`budget: only ${source.htmlCount} HTML pages in ${source.name}, expected >= ${MIN_HTML_PAGES}; likely a partial build artefact\n${describeBuildOutput(root, distDir)}`)
  process.exit(1)
}

// The resolver returns every rendered artefact (.html, .rsc, .body, .meta); the
// budget is about what a browser downloads for a page, so only HTML is measured.
const files = source.files.filter((file) => file.endsWith('.html'))

for (const file of files) {
  const rel = path.relative(root, file).split(path.sep).join('/')
  const size = gzipSize(file)
  let limit = budgets.tool
  let kind = 'tool'
  const isHome = rel.endsWith('app/page.html')
    || rel.endsWith('app/index.html')
    // Vercel's static layout names the home page after the URL, not the route file.
    || rel.endsWith('/output/static/index.html')
  if (isHome) {
    limit = budgets.home
    kind = 'home'
  } else if (rel.includes('/video/')) {
    limit = budgets.video
    kind = 'video'
  }
  if (size > limit) failures.push(`${rel}: ${size.toFixed(1)} KB gzip > ${limit} KB (${kind})`)
}

if (failures.length) {
  console.error(`budget: ${failures.length} page(s) over budget`)
  for (const line of failures) console.error(` - ${line}`)
  process.exit(1)
}
console.log(`budget: passed (${files.length} HTML pages from ${source.name}, gzip limits ${JSON.stringify(budgets)} KB)`)
