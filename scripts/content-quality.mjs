#!/usr/bin/env node
/**
 * content-quality.mjs — 原创度与禁用词扫描。
 *
 * 判定口径（与项目约定一致）：
 *   - 英文：5 个连续单词与任一上游原文重合，则该位置算重合
 *   - 中文：8 个连续汉字与任一上游原文重合，则该位置算重合
 *   - 重合占比 = 被重合覆盖的 token 位置数 / 全文 token 位置数，阈值 ≤ 0.15
 *   - 禁用词：命中即失败（AI 套话与营销空话清单）
 *
 * 用法：
 *   node scripts/content-quality.mjs --draft <file> --ref <file> [--ref <file> ...] [--json=<out>]
 *   退出码：0 通过；1 超标；2 参数错误。
 */
import { readFileSync, writeFileSync } from 'node:fs'

const argv = process.argv.slice(2)
const drafts = []
const refs = []
let jsonOut = ''

for (let i = 0; i < argv.length; i += 1) {
  const a = argv[i]
  if (a === '--draft') drafts.push(argv[++i])
  else if (a === '--ref') refs.push(argv[++i])
  else if (a.startsWith('--json=')) jsonOut = a.slice('--json='.length)
}

if (!drafts.length || !refs.length) {
  console.error('usage: node content-quality.mjs --draft <file> --ref <file> [--ref <file>...] [--json=out.json]')
  process.exit(2)
}

const MAX_RATIO = 0.15
const EN_NGRAM = 5
const ZH_NGRAM = 8

const BANNED = [
  'delve', 'dive into', 'seamless', 'seamlessly', 'unlock', 'unleash', 'elevate',
  'empower', 'leverage', 'robust', 'cutting-edge', 'game-changer', 'game changer',
  "in today's fast-paced", 'in the digital age', 'look no further', 'whether you are a',
  'whether you are an', "it's important to note", 'in conclusion', 'furthermore', 'moreover',
  'comprehensive solution', 'hassle-free', 'state-of-the-art', 'revolutionize', 'supercharge',
  'effortless', 'effortlessly', 'take it to the next level', 'trusted by thousands',
  'powerful yet simple', 'one-stop', 'best-in-class', 'world-class', 'revolutionary',
]

/** Strip markdown scaffolding so the scan sees prose, not syntax. */
function plain(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^[>*+-]\s+/gm, ' ')
    .replace(/\|/g, ' ')
    .toLowerCase()
}

/** English tokens: words with internal apostrophes/hyphens kept together. */
function enTokens(text) {
  return (text.match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/g) || [])
}

/** Chinese tokens: runs of CJK characters expanded per-character. */
function zhChars(text) {
  return (text.match(/[\u4e00-\u9fff]/g) || [])
}

/** Positions of n-grams from `tokens` that also appear in any reference token list. */
function overlapPositions(tokens, n, refTokenSets) {
  const covered = new Set()
  if (tokens.length < n) return { covered, total: tokens.length, phrases: [] }
  const phrases = new Set()
  for (let i = 0; i + n <= tokens.length; i += 1) {
    const gram = tokens.slice(i, i + n).join(' ')
    if (refTokenSets.some((set) => set.has(gram))) {
      phrases.add(gram)
      for (let k = i; k < i + n; k += 1) covered.add(k)
    }
  }
  return { covered, total: tokens.length, phrases: [...phrases] }
}

function ngramSet(tokens, n) {
  const set = new Set()
  for (let i = 0; i + n <= tokens.length; i += 1) set.add(tokens.slice(i, i + n).join(' '))
  return set
}

const refTexts = refs.map((f) => plain(readFileSync(f, 'utf8')))
const refEn = refTexts.map((t) => ngramSet(enTokens(t), EN_NGRAM))
const refZh = refTexts.map((t) => ngramSet(zhChars(t), ZH_NGRAM))

const report = { generatedAt: new Date().toISOString(), thresholds: { maxRatio: MAX_RATIO, enNgram: EN_NGRAM, zhNgram: ZH_NGRAM }, refs, drafts: [] }
let failed = false

for (const d of drafts) {
  const text = plain(readFileSync(d, 'utf8'))
  const en = enTokens(text)
  const zh = zhChars(text)
  const enHit = overlapPositions(en, EN_NGRAM, refEn)
  const zhHit = overlapPositions(zh, ZH_NGRAM, refZh)
  const enRatio = en.length ? enHit.covered.size / en.length : 0
  const zhRatio = zh.length ? zhHit.covered.size / zh.length : 0
  // The stricter of the two decides; a page can be mostly English with a Chinese block.
  const ratio = Math.max(enRatio, zhRatio)

  const lowered = text
  const bannedHits = BANNED.filter((w) => {
    const re = new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i')
    return re.test(lowered)
  })

  const ok = ratio <= MAX_RATIO && bannedHits.length === 0
  if (!ok) failed = true

  report.drafts.push({
    file: d,
    words: en.length,
    chineseChars: zh.length,
    overlap: { en: Number(enRatio.toFixed(4)), zh: Number(zhRatio.toFixed(4)), used: Number(ratio.toFixed(4)), pass: ratio <= MAX_RATIO },
    longestPhrases: enHit.phrases.sort((a, b) => b.length - a.length).slice(0, 8),
    banned: bannedHits,
    pass: ok,
  })
}

console.log(JSON.stringify(report, null, 2))
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2))
process.exit(failed ? 1 : 0)
