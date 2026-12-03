/**
 * Writes docs/B-LAYER-ROLLOUT.md: which non-indexable tools go live when.
 *
 * The plan is derived, not hand-maintained. A tool that already carries
 * authored howTo steps has been through a manual check, so it can move first;
 * the rest are grouped by category weight. Dates are proposals — the release
 * itself is still a line moved from B to A in lib/launch-layer.ts.
 *
 * Run: tsx scripts/gen-b-layer-plan.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const { toolsConfig } = await import(pathToFileURL(path.join(root, 'lib/tools-config.ts')).href)
const { isIndexableTool } = await import(pathToFileURL(path.join(root, 'lib/launch-layer.ts')).href)
const { toolCategories } = await import(pathToFileURL(path.join(root, 'lib/tool-categories.ts')).href)

const WAVES = [
  {
    id: 'W1',
    date: '2026-12-17',
    title: 'Image and document tools',
    note: 'Highest search volume of what is left, and these flows share code with tools already released.',
    match: (tool) => ['image', 'pdf'].includes(tool.category),
  },
  {
    id: 'W2',
    date: '2027-01-07',
    title: 'Text, JSON, crypto, web and date tools',
    note: 'Cheap to verify: text in, text out, no engine to wait on. Batch them in one release.',
    match: (tool) => ['text', 'json', 'crypto', 'web', 'date'].includes(tool.category),
  },
  {
    id: 'W3',
    date: '2027-01-28',
    title: 'Anything still left',
    note: 'Long-tail tools that need a real file fixture before they can be released.',
    match: () => true,
  },
]
const pending = toolsConfig.filter((tool) => !isIndexableTool(tool.slug))
const assigned = new Set()
const rows = []

// Nothing left to schedule: the last 81 tools moved in one step on 2026-12-03
// instead of waiting for W1 and W2, so the plan is now a record, not a queue.
if (pending.length === 0) {
  const doc = [
    '# B-layer release plan',
    '',
    `Generated ${new Date().toISOString().slice(0, 10)} by \`scripts/gen-b-layer-plan.mjs\`.`,
    '',
    `**No tools are waiting.** All ${toolsConfig.length} registry entries are in the A layer and indexable.`,
    '',
    '## History',
    '',
    '- 2026-12-03 — the site launched with 38 indexable tools and 81 held back with `noindex`.',
    '- 2026-12-17 and 2027-01-07 were the proposed waves for the remaining 81 (37 image and document, then 44 text, JSON, crypto, web and date).',
    '- 2026-12-03 — the whole backlog went out in one step: English copy throughout, features, use cases and an FAQ on every page, every page prerendering cleanly. The planned waves were dropped as unnecessary.',
    '',
    'To hold a page back again, remove its slug from `A_LAYER_MIGRATED_SLUGS` in `lib/launch-layer.ts` and rebuild; `guard.mjs` then expects it to be `noindex`.',
    '',
  ]
  const out = path.join(root, 'docs/B-LAYER-ROLLOUT.md')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, doc.join('\n'))
  console.log(`b-layer plan: nothing pending, ${toolsConfig.length} tools indexable -> docs/B-LAYER-ROLLOUT.md`)
  process.exit(0)
}

for (const wave of WAVES) {
  for (const tool of pending) {
    if (assigned.has(tool.slug)) continue
    if (!wave.match(tool)) continue
    assigned.add(tool.slug)
    rows.push({ wave, tool })
  }
}

const unassigned = pending.filter((tool) => !assigned.has(tool.slug))
if (unassigned.length > 0) throw new Error(`unassigned tools: ${unassigned.map((t) => t.slug).join(', ')}`)

const lines = []
lines.push('# B-layer release plan')
lines.push('')
lines.push(`Generated ${new Date().toISOString().slice(0, 10)} by \`scripts/gen-b-layer-plan.mjs\` from \`lib/tools-config.ts\` and \`lib/launch-layer.ts\`.`)
lines.push('')
lines.push(`**${pending.length} tools are online but not indexable.** ${toolsConfig.length - pending.length} of ${toolsConfig.length} tools are in the A layer.`)
lines.push('')
lines.push('## How the plan works')
lines.push('')
lines.push('A tool moves when three things are true: the copy is English and factual, the flow has been walked through with a real file, and the page carries no claim the tool cannot back up. Every tool that already carried authored steps is in the A layer as of 2026-12-03, so the first wave here is chosen by search demand instead.')
lines.push('')
lines.push('A category page becomes indexable on its own once 3 of its tools are in the A layer (`MIN_INDEXABLE_TOOLS_PER_CATEGORY`); nothing else has to be done for it.')
lines.push('')
lines.push('## Waves')
lines.push('')
lines.push('| Wave | Date | Scope | Tools |')
lines.push('|---|---|---|---|')
for (const wave of WAVES) {
  const count = rows.filter((row) => row.wave.id === wave.id).length
  if (count === 0) continue
  lines.push(`| ${wave.id} | ${wave.date} | ${wave.title} | ${count} |`)
}
lines.push('')

for (const wave of WAVES) {
  const items = rows.filter((row) => row.wave.id === wave.id)
  if (items.length === 0) continue
  lines.push(`## ${wave.id} — ${wave.title} (${wave.date}, ${items.length} tools)`)
  lines.push('')
  lines.push(wave.note)
  lines.push('')
  lines.push('| Tool | Group | Authored steps | Page |')
  lines.push('|---|---|---|---|')
  for (const { tool } of items) {
    const label = toolCategories.find((category) => category.id === tool.category)?.label ?? tool.category
    lines.push(
      `| ${tool.name} | ${label} | ${tool.seo.howTo?.length ? 'yes' : 'no'} | \`/tools/${tool.category}/${tool.slug}\` |`,
    )
  }
  lines.push('')
}

lines.push('## After each wave')
lines.push('')
lines.push('1. Move the slugs from the B list into `A_LAYER_MIGRATED_SLUGS` in `lib/launch-layer.ts`.')
lines.push('2. `npm run build` — `guard.mjs` fails if an A-layer page is still `noindex`, and the sitemap count should grow by exactly the number of tools moved.')
lines.push('3. Push to `main`; the deploy runs the same gate.')
lines.push('4. Resubmit `/sitemap.xml` in Search Console and watch the newly indexed count for two weeks before the next wave.')
lines.push('')

const out = path.join(root, 'docs/B-LAYER-ROLLOUT.md')
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, lines.join('\n'))
console.log(`b-layer plan: ${pending.length} tools across ${WAVES.length} waves -> docs/B-LAYER-ROLLOUT.md`)
