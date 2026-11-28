/**
 * network-probe.mjs — positive control for the network audit.
 *
 * The 24-path audit asserts "no request carried a body". A zero can also mean
 * the listener is blind. This script makes requests that MUST be caught — a
 * main-thread fetch POST, a Worker fetch POST, and navigator.sendBeacon — then
 * reports which ones the listener saw and which ones the sink actually received.
 *
 * Usage: node network-probe.mjs <siteUrl> <outJson>
 */
import { chromium } from 'playwright'
import http from 'node:http'
import { writeFileSync } from 'node:fs'

const site = (process.argv[2] || 'https://privacy-first-demo.vercel.app').replace(/\/$/, '')
const outJson = process.argv[3] || 'network-probe.json'
const PORT = 8899

const received = []
const sink = http.createServer((req, res) => {
  let bytes = 0
  req.on('data', (c) => (bytes += c.length))
  req.on('end', () => {
    received.push({ method: req.method, url: req.url || '', bytes })
    res.writeHead(204, {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'POST, PUT, OPTIONS',
      'access-control-allow-headers': '*',
    })
    res.end()
  })
})
await new Promise((r) => sink.listen(PORT, '127.0.0.1', r))

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const ctx = await browser.newContext()
const page = await ctx.newPage()

const seenContext = []
const seenPage = []
const grab = (req, sinkArr) => {
  let bytes = 0
  try {
    const buf = req.postDataBuffer()
    bytes = buf ? buf.length : 0
  } catch {
    bytes = 0
  }
  sinkArr.push({ method: req.method(), url: req.url(), bytes, type: req.resourceType() })
}

page.on('request', (r) => grab(r, seenPage))
ctx.on('request', (r) => grab(r, seenContext))

await page.goto(site + '/?probe=' + Date.now(), { waitUntil: 'networkidle' })

const probe = await page.evaluate(async (port) => {
  const out = { main: null, worker: null, beacon: null }
  try {
    const r = await fetch(`http://127.0.0.1:${port}/probe-main`, { method: 'POST', body: 'PROBE_MAIN_BODY' })
    out.main = 'status ' + r.status
  } catch (e) {
    out.main = 'ERR ' + e.message
  }
  out.worker = await new Promise((resolve) => {
    const code = `fetch('http://127.0.0.1:${port}/probe-worker',{method:'POST',body:'PROBE_WORKER_BODY'}).then(r=>postMessage('status '+r.status)).catch(e=>postMessage('ERR '+e.message))`
    const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })))
    const timer = setTimeout(() => resolve('timeout'), 8000)
    w.onmessage = (e) => {
      clearTimeout(timer)
      resolve(e.data)
    }
    w.onerror = (e) => {
      clearTimeout(timer)
      resolve('worker error ' + e.message)
    }
  })
  try {
    out.beacon = navigator.sendBeacon(`http://127.0.0.1:${port}/probe-beacon`, 'PROBE_BEACON_BODY')
  } catch (e) {
    out.beacon = 'ERR ' + e.message
  }
  return out
}, PORT)

await page.waitForTimeout(1500)
await browser.close()
await new Promise((r) => sink.close(r))

const pick = (arr, frag) => arr.filter((r) => r.url.includes(frag))
const matrix = [
  { probe: 'main-thread fetch POST', frag: '/probe-main' },
  { probe: 'worker fetch POST', frag: '/probe-worker' },
  { probe: 'sendBeacon POST', frag: '/probe-beacon' },
].map(({ probe: name, frag }) => {
  const pageHit = pick(seenPage, frag)
  const ctxHit = pick(seenContext, frag)
  const sinkHit = pick(received, frag)
  return {
    probe: name,
    pageListener: pageHit.length,
    contextListener: ctxHit.length,
    sinkReceived: sinkHit.length,
    method: ctxHit[0]?.method || pageHit[0]?.method || '-',
    bodyBytesSeen: ctxHit[0]?.bytes ?? pageHit[0]?.bytes ?? 0,
    sinkBytes: sinkHit[0]?.bytes ?? 0,
  }
})

const ok = matrix.every((m) => m.contextListener > 0 && m.sinkReceived > 0)
const out = {
  site,
  at: new Date().toISOString(),
  pageResult: probe,
  matrix,
  contextListenerCaughtAll: ok,
  note: ok
    ? 'Context-level listener observed all three probes; the zero-body result in the audit is a real zero, not a blind spot.'
    : 'Context-level listener MISSED at least one probe; audit results are not trustworthy.',
}
writeFileSync(outJson, JSON.stringify(out, null, 2))
console.log(JSON.stringify(out, null, 2))
process.exit(ok ? 0 : 1)
