#!/usr/bin/env node
/**
 * csp-probe.mjs — CSP 强制阶段的主动探针（供 G7 里程碑 M3 使用）。
 *
 * 目的：证明「不能外发」不是靠没有代码去外发，而是 CSP 真的拦住了。
 * 做法：同一页面依次在主线程与 blob Worker 里主动 fetch 一个站外地址，
 *      收集 securitypolicyviolation 事件，并记录 fetch 的实际结果。
 *
 * 判定：
 *   - 探针自检（无 CSP 环境，例如当前线上）：两处都应返回 sent，违规数 0。
 *     若自检失败，说明探针本身有问题，后续「被拦截」的结论无效。
 *   - CSP 强制后：两处都应返回 blocked，且各产生至少一条 effectiveDirective=connect-src 的违规。
 *
 * 用法：
 *   node scripts/e2e/csp-probe.mjs <baseUrl> [--json=<out.json>]
 * 退出码：
 *   0 = 与预期一致（--expect=blocked|sent）
 *   1 = 与预期不一致
 *   2 = 参数错误
 */
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'

// playwright 由调用方的 node_modules 提供（与 driver.mjs 不同，本脚本自带浏览器启动）
const req = createRequire(path.join(process.cwd(), 'noop.js'))
const { chromium } = req('playwright')

const argv = process.argv.slice(2)
const base = argv.find((a) => !a.startsWith('--'))
const jsonArg = argv.find((a) => a.startsWith('--json='))
const expectArg = argv.find((a) => a.startsWith('--expect='))
if (!base) {
  console.error('usage: node scripts/e2e/csp-probe.mjs <baseUrl> [--expect=sent|blocked] [--json=out.json]')
  process.exit(2)
}
const expect = expectArg ? expectArg.split('=')[1] : 'sent'
const outFile = jsonArg ? jsonArg.split('=')[1] : ''

const TARGET = 'https://example.com/csp-probe'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage()

// 页面级违规收集器必须在导航前注入，才抓得到加载期的违规
await page.addInitScript(() => {
  window.__cspViolations = []
  document.addEventListener('securitypolicyviolation', (e) => {
    window.__cspViolations.push({
      directive: e.effectiveDirective,
      blocked: e.blockedURI,
      disposition: e.disposition,
    })
  })
})

const result = { base, target: TARGET, expect, probe: {}, violations: [], pass: false }
await page.goto(base, { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(800)

// 1) 主线程
result.probe.mainThread = await page.evaluate(async (url) => {
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store' })
    return 'sent'
  } catch (e) {
    return 'blocked:' + (e && e.name)
  }
}, TARGET)

// 2) blob Worker（同一 CSP 继承到 worker 上下文）
result.probe.worker = await page.evaluate((url) => {
  return new Promise((resolve) => {
    const src = `
      const workerViolations = []
      self.addEventListener('securitypolicyviolation', (e) => {
        workerViolations.push({ directive: e.effectiveDirective, blocked: e.blockedURI, disposition: e.disposition })
      })
      self.onmessage = async (ev) => {
        let status
        try { await fetch(ev.data, { mode: 'no-cors', cache: 'no-store' }); status = 'sent' }
        catch (e) { status = 'blocked:' + (e && e.name) }
        // securitypolicyviolation inside a Worker is dispatched asynchronously,
        // often after fetch() has already rejected. Let it land before reporting.
        await new Promise((r) => setTimeout(r, 600))
        postMessage({ status, violations: workerViolations })
      }`
    let w
    try {
      w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })))
    } catch (e) {
      resolve({ status: 'worker-create-failed:' + (e && e.name), violations: [] })
      return
    }
    const timer = setTimeout(() => resolve({ status: 'timeout', violations: [] }), 8000)
    w.onmessage = (e) => { clearTimeout(timer); resolve(e.data) }
    w.onerror = (e) => { clearTimeout(timer); resolve({ status: 'worker-error:' + (e.message || 'unknown'), violations: [] }) }
    w.postMessage(url)
  })
}, TARGET)

await page.waitForTimeout(1200)
result.violations = await page.evaluate(() => window.__cspViolations || [])
if (result.probe.worker && typeof result.probe.worker === 'object') {
  result.violations.push(...(result.probe.worker.violations || []))
  result.probe.worker = result.probe.worker.status
}
await browser.close()

const connectViolations = result.violations.filter((v) => v.directive === 'connect-src')
result.counts = {
  total: result.violations.length,
  connectSrc: connectViolations.length,
}

if (expect === 'blocked') {
  result.pass =
    String(result.probe.mainThread).startsWith('blocked') &&
    String(result.probe.worker).startsWith('blocked') &&
    result.counts.connectSrc >= 2
} else {
  // 自检：无 CSP 时探针应真的把请求发出去
  result.pass = result.probe.mainThread === 'sent' && result.probe.worker === 'sent'
}

console.log(JSON.stringify(result, null, 2))
if (outFile) fs.writeFileSync(outFile, JSON.stringify(result, null, 2))
process.exit(result.pass ? 0 : 1)
