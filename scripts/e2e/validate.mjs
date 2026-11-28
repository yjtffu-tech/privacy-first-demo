/** Programmatic output validators used by the Playwright E2E driver. */
import fs from 'node:fs'
import JSZip from 'jszip'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
import { decompressFrames, parseGIF } from 'gifuct-js'

function read(file) {
  return fs.readFileSync(file)
}

export function imageInfoFromBuffer(b) {
  if (b.subarray(1, 4).toString() === 'PNG') {
    return { format: 'png', width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let off = 2
    while (off < b.length - 9) {
      if (b[off] !== 0xff) { off++; continue }
      const marker = b[off + 1]
      if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
        return { format: 'jpeg', height: b.readUInt16BE(off + 5), width: b.readUInt16BE(off + 7) }
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01) { off += 2; continue }
      off += 2 + b.readUInt16BE(off + 2)
    }
    return { format: 'jpeg', width: 0, height: 0 }
  }
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') {
    const kind = b.subarray(12, 16).toString()
    if (kind === 'VP8X') return { format: 'webp', width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) }
    if (kind === 'VP8 ') return { format: 'webp', width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
  }
  return { format: 'unknown', width: 0, height: 0 }
}

export function imageInfo(file) {
  return imageInfoFromBuffer(read(file))
}

export function wavInfo(file) {
  const b = read(file)
  if (b.subarray(0, 4).toString() !== 'RIFF' || b.subarray(8, 12).toString() !== 'WAVE') {
    throw new Error('not a RIFF/WAVE file')
  }
  let off = 12
  let fmt = null
  let dataLen = 0
  while (off + 8 <= b.length) {
    const id = b.subarray(off, off + 4).toString()
    const size = b.readUInt32LE(off + 4)
    if (id === 'fmt ') fmt = { channels: b.readUInt16LE(off + 10), rate: b.readUInt32LE(off + 12), bits: b.readUInt16LE(off + 22) }
    if (id === 'data') dataLen = size
    off += 8 + size + (size % 2)
  }
  if (!fmt) throw new Error('WAVE fmt chunk missing')
  const bytesPerSample = fmt.channels * (fmt.bits / 8)
  return { format: 'wav', ...fmt, dataBytes: dataLen, duration: bytesPerSample ? dataLen / (fmt.rate * bytesPerSample) : 0 }
}

export function gifInfo(file) {
  const b = read(file)
  if (b.subarray(0, 3).toString() !== 'GIF') throw new Error('not a GIF file')
  let frames = 0
  for (let i = 0; i < b.length - 4; i++) if (b[i] === 0x2c) frames++
  let decoded = 0
  try { decoded = decompressFrames(parseGIF(b.subarray(0, b.length)), true).length } catch { /* header count is enough */ }
  return { format: 'gif', width: b.readUInt16LE(6), height: b.readUInt16LE(8), frames: Math.max(frames, decoded) }
}

export async function pdfInfo(file, password = undefined) {
  const b = read(file)
  const encrypted = b.includes(Buffer.from('/Encrypt'))
  const doc = await pdfjs.getDocument({
    data: new Uint8Array(b),
    ...(password ? { password } : {}),
  }).promise
  const text = []
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n)
    const content = await page.getTextContent()
    text.push(content.items.map((i) => i.str || '').join(''))
  }
  return { format: 'pdf', pages: doc.numPages, encrypted, text: text.join('\n') }
}

function check(name, pass, detail) {
  return { name, pass: Boolean(pass), detail }
}

/** Validate a downloaded file against expectations; returns a structured result. */
export async function validateDownload(kind, file, expected = {}) {
  const checks = []
  let info = {}
  try {
    if (kind === 'image') {
      info = imageInfo(file)
      checks.push(check('decodable header', info.width > 0 && info.height > 0, info))
      if (expected.width) checks.push(check('width', info.width === expected.width, `${info.width} vs ${expected.width}`))
      if (expected.maxWidth) checks.push(check('width cap', info.width <= expected.maxWidth, `${info.width} <= ${expected.maxWidth}`))
      if (expected.height) checks.push(check('height', info.height === expected.height, `${info.height} vs ${expected.height}`))
      if (expected.format) checks.push(check('format', info.format === expected.format, `${info.format} vs ${expected.format}`))
      if (expected.noExif) checks.push(check('no EXIF marker', !read(file).includes(Buffer.from('Exif')), 'APP1/Exif absent'))
    } else if (kind === 'audio') {
      info = wavInfo(file)
      checks.push(check('WAV header', info.format === 'wav' && info.dataBytes > 0, info))
      if (expected.minDuration) checks.push(check('duration', info.duration >= expected.minDuration - 0.02, `${info.duration.toFixed(3)}s >= ${expected.minDuration}s`))
      if (expected.maxDuration) checks.push(check('duration upper bound', info.duration <= expected.maxDuration + 0.02, `${info.duration.toFixed(3)}s <= ${expected.maxDuration}s`))
      if (expected.channels) checks.push(check('channels', info.channels === expected.channels, `${info.channels} vs ${expected.channels}`))
    } else if (kind === 'gif') {
      info = gifInfo(file)
      checks.push(check('GIF frames', info.frames >= (expected.minFrames || 1), `${info.frames} frames`))
      if (expected.minFrames) checks.push(check('frame count', info.frames >= expected.minFrames, `${info.frames} >= ${expected.minFrames}`))
    } else if (kind === 'pdf') {
      info = await pdfInfo(file, expected.password)
      checks.push(check('PDF opens', info.pages > 0, `${info.pages} pages`))
      if (expected.pages) checks.push(check('page count', info.pages === expected.pages, `${info.pages} vs ${expected.pages}`))
      if (expected.minPages) checks.push(check('min pages', info.pages >= expected.minPages, `${info.pages} >= ${expected.minPages}`))
      if (expected.textIncludes) checks.push(check('text layer', info.text.includes(expected.textIncludes), JSON.stringify(info.text.slice(0, 120))))
      if (expected.noText) checks.push(check('no text layer', info.text.trim().length === 0, JSON.stringify(info.text.slice(0, 120))))
      if (expected.encrypted === true) checks.push(check('encrypted', info.encrypted, `/Encrypt present=${info.encrypted}`))
      if (expected.encrypted === false) checks.push(check('not encrypted', !info.encrypted, `/Encrypt present=${info.encrypted}`))
    } else if (kind === 'zip-images') {
      const zip = await JSZip.loadAsync(read(file))
      const names = Object.keys(zip.files).filter((n) => /\.(png|jpe?g)$/i.test(n) && !zip.files[n].dir)
      info = { entries: names.length, names: names.slice(0, 8) }
      checks.push(check('image entries', names.length >= (expected.minEntries || 1), `${names.length} images`))
      if (expected.minEntries) checks.push(check('entry count', names.length >= expected.minEntries, `${names.length} >= ${expected.minEntries}`))
      if (names.length) {
        const first = await zip.files[names[0]].async('nodebuffer')
        const img = imageInfoFromBuffer(first)
        checks.push(check('first image decodes', img.width > 0 && img.height > 0, img))
      }
    } else if (kind === 'svg') {
      const text = read(file).toString('utf8')
      info = { bytes: text.length }
      checks.push(check('svg root', /<svg[\s>]/i.test(text), text.slice(0, 60)))
      if (expected.includes) checks.push(check('encoded payload', text.includes(expected.includes), expected.includes))
    } else if (kind === 'text') {
      const text = read(file).toString('utf8')
      info = { bytes: text.length }
      checks.push(check('non-empty', text.trim().length > 0, `${text.length} chars`))
      if (expected.includes) checks.push(check('payload', text.includes(expected.includes), expected.includes))
    } else {
      throw new Error(`unknown kind: ${kind}`)
    }
  } catch (error) {
    checks.push(check('open/parse', false, error.message))
  }
  return { pass: checks.length > 0 && checks.every((c) => c.pass), checks, info }
}

if (process.argv[1] && process.argv[1].endsWith('validate.mjs')) {
  const [kind, file, json] = process.argv.slice(2)
  if (!kind || !file) throw new Error('usage: node validate.mjs <kind> <file> [expected-json]')
  const result = await validateDownload(kind, file, json ? JSON.parse(json) : {})
  console.log(JSON.stringify(result, null, 2))
  if (!result.pass) process.exitCode = 1
}
