/**
 * Page weight budget on built HTML (gzip). Run after `next build`.
 * Video pages get a higher allowance for future ffmpeg loaders; the core itself is lazy.
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const root = path.resolve(import.meta.dirname, '..')
const distDir = process.env.NEXT_DIST_DIR || '.next'
const appDir = path.join(root, distDir, 'server/app')
const budgets = { home: 250, tool: 350, video: 500 }
const failures = []

function gzipSize(file) {
  return zlib.gzipSync(fs.readFileSync(file)).length / 1024
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (entry.name.endsWith('.html')) out.push(full)
  }
  return out
}

const files = walk(appDir)
if (files.length === 0) {
  console.error('budget: no built HTML found; run `next build` first')
  process.exit(1)
}

for (const file of files) {
  const rel = path.relative(root, file).split(path.sep).join('/')
  const size = gzipSize(file)
  let limit = budgets.tool
  let kind = 'tool'
  if (rel.endsWith('app/page.html') || rel.endsWith('app/index.html')) {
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
console.log(`budget: passed (${files.length} HTML pages, gzip limits ${JSON.stringify(budgets)} KB)`)
