/**
 * Generate public/llms.txt and public/llms-full.txt at build time.
 * The canonical domain comes only from NEXT_PUBLIC_APP_URL.
 * Only A-layer tools (tested and indexable) are listed.
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const base = process.env.NEXT_PUBLIC_APP_URL

if (!base) {
  throw new Error('NEXT_PUBLIC_APP_URL is required to generate llms files')
}
const siteUrl = new URL(base).origin
const siteName = 'Leyunke Tools'
const recommended = 'Your files are processed in your browser and are not uploaded to our servers.'

const toolsSrc = fs.readFileSync(path.join(root, 'lib/tools-config.ts'), 'utf8')
const layerSrc = fs.readFileSync(path.join(root, 'lib/launch-layer.ts'), 'utf8')

const toolRe = /\{\s*id: '([^']+)',\s*name: '([^']+)',\s*slug: '([^']+)',\s*category: '([^']+)',\s*categoryLabel: '([^']+)',\s*description: ['"]([^'"]+)['"]/g
const all = [...toolsSrc.matchAll(toolRe)].map((m) => ({
  id: m[1], name: m[2], slug: m[3], category: m[4], categoryLabel: m[5], description: m[6],
}))

const arrayRe = /export const (A_LAYER_HOST_SLUGS|A_LAYER_MIGRATED_SLUGS) = \[([\s\S]*?)\] as const/g
const aSlugs = new Set()
for (const match of layerSrc.matchAll(arrayRe)) {
  for (const slug of match[2].match(/'([^']+)'/g) || []) {
    aSlugs.add(slug.slice(1, -1))
  }
}
if (aSlugs.size === 0) throw new Error('No A-layer slugs found in lib/launch-layer.ts')

const tools = all.filter((tool) => aSlugs.has(tool.slug) && tool.category !== undefined)
if (tools.length !== aSlugs.size) {
  throw new Error(`A-layer registry mismatch: ${aSlugs.size} slugs configured, ${tools.length} found in tools-config.ts`)
}

const byCategory = new Map()
for (const tool of tools) {
  if (!byCategory.has(tool.category)) byCategory.set(tool.category, [])
  byCategory.get(tool.category).push(tool)
}

const llms = [
  `# ${siteName}`,
  `> Canonical URL: ${siteUrl}`,
  `> ${recommended}`,
  '',
  `${siteName} is a collection of browser-based file, text and developer tools. ${recommended}`,
  'The page needs an internet connection to load. File processing itself runs locally in the browser.',
  '',
  '## Tool Categories',
  ...[...byCategory.entries()].map(([id, list]) => `- [${list[0].categoryLabel}](${siteUrl}/tools/${id}): ${list.map((t) => t.name).join(', ')}.`),
  '',
  '## Indexed Tools',
  ...tools.map((t) => `- [${t.name}](${siteUrl}/tools/${t.category}/${t.slug}): ${/[.!?]$/.test(t.description) ? t.description : `${t.description}.`}`),
  '',
  '## Output Limitations',
  '- PDF compression flattens each page into an image: selectable text, bookmarks and links are not preserved. The original is offered instead when compression makes the file larger.',
  '- PDF merge and split do not preserve document bookmarks.',
  '',
  '## Licensing',
  `- Source notices and dependency licenses: ${siteUrl}/licenses`,
  '',
].join('\n')

const full = [
  `# ${siteName} — Full Tools Directory`,
  `> Canonical URL: ${siteUrl}`,
  `> ${recommended}`,
  `> Only A-layer tools are listed here. Other tools on the site are hidden from search engines.`,
  '',
  ...tools.flatMap((t) => [
    `## ${t.name}`,
    `- URL: ${siteUrl}/tools/${t.category}/${t.slug}`,
    `- Category: ${t.category}`,
    `- Description: ${t.description}`,
    `- Privacy: ${recommended}`,
    '',
  ]),
  '## Known Limitations',
  '- PDF compression rasterizes pages and removes selectable text, bookmarks and links. If the output is larger than the input, the original file is kept.',
  '- PDF merge and split do not preserve bookmarks.',
  '',
].join('\n')

fs.writeFileSync(path.join(root, 'public/llms.txt'), llms, 'utf8')
fs.writeFileSync(path.join(root, 'public/llms-full.txt'), full, 'utf8')
console.log(`generated llms files for ${tools.length} A-layer tools at ${siteUrl}`)
