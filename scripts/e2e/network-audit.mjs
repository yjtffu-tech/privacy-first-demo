/**
 * network-audit.mjs — run the E2E driver while recording every network request.
 *
 * Purpose: prove that processing a local file never leaves the browser. The
 * driver uploads fixtures through a file input, so the only thing that could
 * leak content is a request body (POST/PUT/PATCH) or a cross-origin upload.
 *
 * Usage:
 *   E2E_BASE_URL=... E2E_FIXTURES_DIR=... E2E_OUTPUT_DIR=... \
 *   node network-audit.mjs <driverPath> <resultJson> <networkJson>
 */
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const [driverPath, outJson, netJson] = process.argv.slice(2)
if (!driverPath || !outJson || !netJson) {
  console.error('usage: node network-audit.mjs <driverPath> <resultJson> <networkJson>')
  process.exit(2)
}

const base = (process.env.E2E_BASE_URL || '').replace(/\/$/, '')
const src = readFileSync(driverPath, 'utf8')
const fn = (0, eval)(`(${src})`)

mkdirSync(process.env.E2E_OUTPUT_DIR, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const ctx = await browser.newContext({ acceptDownloads: true })
const page = await ctx.newPage()

const cases = []
let current = null
const other = []

const isSameOrigin = (u) => {
  try {
    return new URL(u).origin === new URL(base).origin
  } catch {
    return false
  }
}

const record = (entry) => {
  if (current) current.requests.push(entry)
  else other.push(entry)
}

// Context-level, not page-level: requests issued from a Worker (or any other
// page in the context) are attributed to the context. A page-only listener can
// miss worker traffic entirely, which would turn "0 requests with a body" into
// a blind spot instead of a finding. network-probe.mjs is the positive control.
ctx.on('request', (req) => {
  let bodyBytes = 0
  try {
    const buf = req.postDataBuffer()
    bodyBytes = buf ? buf.length : 0
  } catch {
    bodyBytes = 0
  }
  record({
    method: req.method(),
    url: req.url(),
    resourceType: req.resourceType(),
    sameOrigin: isSameOrigin(req.url()),
    bodyBytes,
    contentType: (req.headers()['content-type'] || '').split(';')[0],
    isNavigation: req.isNavigationRequest(),
  })
})

ctx.on('requestfailed', (req) => {
  record({
    method: req.method(),
    url: req.url(),
    resourceType: req.resourceType(),
    sameOrigin: isSameOrigin(req.url()),
    bodyBytes: 0,
    failed: req.failure()?.errorText || 'unknown',
  })
})

globalThis.__E2E_HOOKS = {
  start(id, path) {
    current = { id, path, startedAt: new Date().toISOString(), requests: [] }
    cases.push(current)
  },
  end() {
    if (current) current.finishedAt = new Date().toISOString()
    current = null
  },
}

const summary = await fn(page)
await browser.close()

const MUTATING = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])
const perCase = cases.map((c) => {
  const mutating = c.requests.filter((r) => MUTATING.has(r.method))
  const withBody = c.requests.filter((r) => r.bodyBytes > 0)
  const cross = c.requests.filter((r) => !r.sameOrigin)
  const crossWithBody = cross.filter((r) => r.bodyBytes > 0)
  return {
    id: c.id,
    path: c.path,
    startedAt: c.startedAt,
    finishedAt: c.finishedAt,
    total: c.requests.length,
    sameOrigin: c.requests.length - cross.length,
    crossOrigin: cross.length,
    crossOriginHosts: [...new Set(cross.map((r) => new URL(r.url).host))],
    mutating: mutating.map((r) => `${r.method} ${r.url}`),
    requestsWithBody: withBody.map((r) => `${r.method} ${r.url} (${r.bodyBytes}B)`),
    crossOriginWithBody: crossWithBody.map((r) => `${r.method} ${r.url} (${r.bodyBytes}B)`),
    requests: c.requests,
  }
})

const totals = {
  cases: perCase.length,
  requests: perCase.reduce((n, c) => n + c.total, 0),
  mutating: perCase.reduce((n, c) => n + c.mutating.length, 0),
  requestsWithBody: perCase.reduce((n, c) => n + c.requestsWithBody.length, 0),
  crossOrigin: perCase.reduce((n, c) => n + c.crossOrigin, 0),
  crossOriginWithBody: perCase.reduce((n, c) => n + c.crossOriginWithBody.length, 0),
  crossOriginHosts: [...new Set(perCase.flatMap((c) => c.crossOriginHosts))],
}

writeFileSync(outJson, JSON.stringify(summary, null, 2))
writeFileSync(netJson, JSON.stringify({ base, at: new Date().toISOString(), totals, perCase, outsideCases: other }, null, 2))
console.log('paths:', summary.results?.length ?? 0, '| page errors:', summary.totalErrors)
console.log('requests:', totals.requests, '| mutating:', totals.mutating, '| withBody:', totals.requestsWithBody)
console.log('cross-origin:', totals.crossOrigin, '| cross-origin with body:', totals.crossOriginWithBody, '| hosts:', totals.crossOriginHosts.join(',') || 'none')
