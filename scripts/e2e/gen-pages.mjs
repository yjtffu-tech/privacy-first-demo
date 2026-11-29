/**
 * gen-pages.mjs — regenerate scripts/e2e/pages.json from a build output.
 *
 * The list comes from the rendered HTML in .next/server/app, so it always
 * matches what the build actually produced rather than a hand-kept array.
 * Internal routes (/_not-found, /_global-error) are dropped: they are not
 * pages a user can land on.
 *
 * Usage:
 *   node gen-pages.mjs [distDir=.next]
 *   node gen-pages.mjs .next-v10
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const distDir = process.argv[2] || '.next'
const root = path.resolve(distDir, 'server/app')
if (!fs.existsSync(root)) {
  console.error(`no build output at ${root}; pass the dist dir, e.g. node gen-pages.mjs .next-v10`)
  process.exit(1)
}

const routes = []
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
      continue
    }
    if (!entry.name.endsWith('.html')) continue
    let route = '/' + path.relative(root, full).split(path.sep).join('/').replace(/\.html$/, '')
    route = route.replace(/\/index$/, '') || '/'
    // Route groups such as (marketing) are not part of the URL.
    route = route.replace(/^\/\([^)]*\)/, '')
    routes.push(route)
  }
}
walk(root)

const pages = [...new Set(routes)]
  .filter((r) => !r.startsWith('/_'))
  .sort()

const out = path.join(here, 'pages.json')
fs.writeFileSync(out, JSON.stringify(pages, null, 1) + '\n')
console.log(`wrote ${pages.length} routes to ${out}`)
