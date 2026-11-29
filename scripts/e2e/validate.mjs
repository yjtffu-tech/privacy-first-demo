/** Programmatic output validators used by the Playwright E2E driver. */
import fs from 'node:fs'
import path from 'node:path'
import JSZip from 'jszip'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
import { decompressFrames, parseGIF } from 'gifuct-js'
import {
  hasExif,
  readExifMeta,
  readPng,
  jpegSize,
  meanColor,
  decodeQr,
  decodeBarcode,
  gifFrameDelays,
  readWav,
  rms,
  magnitudeAt,
  bestCorrelation,
} from './media.mjs'

/** Linear resample: comparisons must run at one rate because AudioContext may differ from the file. */
function resample(samples, from, to) {
  if (from === to) return samples
  const ratio = to / from
  const n = Math.floor(samples.length * ratio)
  const out = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const pos = i / ratio
    const i0 = Math.floor(pos)
    const frac = pos - i0
    const a = samples[i0] ?? 0
    const b = samples[i0 + 1] ?? a
    out[i] = a * (1 - frac) + b * frac
  }
  return out
}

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

export async function pdfInfo(file, password = undefined, probeNoPassword = false) {
  const b = read(file)
  const encrypted = b.includes(Buffer.from('/Encrypt'))
  let rejectedWithoutPassword = null
  if (probeNoPassword) {
    try {
      await pdfjs.getDocument({ data: new Uint8Array(b) }).promise
      rejectedWithoutPassword = false
    } catch {
      rejectedWithoutPassword = true
    }
  }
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
  return { format: 'pdf', pages: doc.numPages, encrypted, rejectedWithoutPassword, text: text.join('\n') }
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
      info = await pdfInfo(file, expected.password, expected.passwordRequired === true)
      checks.push(check('PDF opens', info.pages > 0, `${info.pages} pages`))
      if (expected.passwordRequired) {
        checks.push(check('refuses without password', info.rejectedWithoutPassword === true, `open without password: ${info.rejectedWithoutPassword}`))
      }
      if (expected.pages) checks.push(check('page count', info.pages === expected.pages, `${info.pages} vs ${expected.pages}`))
      if (expected.minPages) checks.push(check('min pages', info.pages >= expected.minPages, `${info.pages} >= ${expected.minPages}`))
      if (expected.textIncludes) checks.push(check('text layer', info.text.includes(expected.textIncludes), JSON.stringify(info.text.slice(0, 120))))
      if (expected.noText) checks.push(check('no text layer', info.text.trim().length === 0, JSON.stringify(info.text.slice(0, 120))))
      if (expected.encrypted === true) checks.push(check('encrypted', info.encrypted, `/Encrypt present=${info.encrypted}`))
      if (expected.encrypted === false) checks.push(check('not encrypted', !info.encrypted, `/Encrypt present=${info.encrypted}`))
      if (expected.below) {
        const ref = path.isAbsolute(expected.below) ? expected.below : path.join(path.dirname(file), expected.below)
        const origBytes = fs.statSync(ref).size
        const outBytes = fs.statSync(file).size
        const ratio = outBytes / origBytes
        info.origBytes = origBytes
        info.outBytes = outBytes
        info.ratio = Number(ratio.toFixed(3))
        checks.push(check(`size below ${Math.round((expected.maxRatio ?? 0.9) * 100)}% of original`, ratio < (expected.maxRatio ?? 0.9), `${outBytes} B / ${origBytes} B = ${(ratio * 100).toFixed(1)}%`))
      }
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
    } else if (kind === 'qr') {
      info = decodeQr(file)
      checks.push(check('QR decodes', Boolean(info.text), info.text ? `"${info.text}"` : 'no payload'))
      if (expected.text) checks.push(check('QR payload', info.text === expected.text, `${JSON.stringify(info.text)} vs ${JSON.stringify(expected.text)}`))
      if (expected.width) checks.push(check('width', info.width === expected.width, `${info.width} vs ${expected.width}`))
      if (expected.height) checks.push(check('height', info.height === expected.height, `${info.height} vs ${expected.height}`))
    } else if (kind === 'barcode') {
      info = decodeBarcode(file)
      checks.push(check('barcode decodes', Boolean(info.text), info.text ? `"${info.text}" (${info.format})` : info.error || 'no payload'))
      if (expected.text) checks.push(check('barcode payload', info.text === expected.text, `${JSON.stringify(info.text)} vs ${JSON.stringify(expected.text)}`))
    } else if (kind === 'image-region') {
      const png = readPng(file)
      info = { width: png.width, height: png.height, mean: meanColor(png, 0, 0, png.width, png.height) }
      checks.push(check('dimensions', png.width === expected.width && png.height === expected.height, `${png.width}x${png.height}`))
      const tol = expected.tolerance ?? 12
      const d = Math.max(Math.abs(info.mean.r - expected.color[0]), Math.abs(info.mean.g - expected.color[1]), Math.abs(info.mean.b - expected.color[2]))
      checks.push(check('region colour', d <= tol, `mean rgb(${info.mean.r},${info.mean.g},${info.mean.b}) vs expected rgb(${expected.color.join(',')}), max delta ${d} <= ${tol}`))
    } else if (kind === 'image-no-exif') {
      const bytes = fs.statSync(file).size
      const jpegMode = expected.container === 'jpeg'
      const dims = jpegMode ? jpegSize(file) : readPng(file)
      const out = await readExifMeta(file)
      info = {
        width: dims.width,
        height: dims.height,
        bytes,
        format: jpegMode ? 'jpeg' : 'png',
        exifMarker: hasExif(file),
        exifTags: out.tags,
        gps: out.gps,
      }
      checks.push(check(jpegMode ? 'decodes as JPEG' : 'decodes as PNG', dims.width > 0 && dims.height > 0, `${dims.width}x${dims.height}, ${bytes} B`))
      checks.push(check('no EXIF marker', info.exifMarker === false, `EXIF marker present: ${info.exifMarker}`))
      checks.push(check('EXIF parser finds no tags', out.tags.length === 0, `${out.tags.length} tags${out.tags.length ? ': ' + out.tags.slice(0, 6).join(',') : ''}`))
      checks.push(check('EXIF parser finds no GPS', out.gps === null, `GPS: ${out.gps === null ? 'none' : JSON.stringify(out.gps)}`))
      if (expected.source) {
        // The other half of the proof: the fixture itself must parse to EXIF+GPS.
        const src = path.isAbsolute(expected.source) ? expected.source : path.join(path.dirname(file), expected.source)
        const input = await readExifMeta(src)
        const srcBytes = fs.statSync(src).size
        const srcHead = fs.readFileSync(src).subarray(0, 3)
        info.input = { bytes: srcBytes, gps: input.gps, make: input.make, model: input.model, takenAt: input.dateTimeOriginal, tags: input.tags.length }
        checks.push(check('input has EXIF tags', input.tags.length > 0, `${input.tags.length} tags: ${input.tags.slice(0, 6).join(',')}`))
        checks.push(check('input has GPS', input.gps !== null, input.gps ? `${input.gps.latitude.toFixed(4)}, ${input.gps.longitude.toFixed(4)}` : 'none'))
        if (expected.gpsTolerance) {
          const ok = input.gps
            && Math.abs(input.gps.latitude - expected.lat) <= expected.gpsTolerance
            && Math.abs(input.gps.longitude - expected.lon) <= expected.gpsTolerance
          checks.push(check('input GPS matches fixture spec', Boolean(ok), input.gps ? `${input.gps.latitude.toFixed(4)} / ${input.gps.longitude.toFixed(4)}` : 'none'))
        }
        checks.push(check('input is a JPEG', srcHead[0] === 0xff && srcHead[1] === 0xd8 && srcHead[2] === 0xff, `head ${srcHead.toString('hex')}`))
      }
      if (expected.maxBytes) checks.push(check('size limit', bytes <= expected.maxBytes, `${bytes} <= ${expected.maxBytes}`))
    } else if (kind === 'image-size-order') {
      const dir = path.dirname(file)
      const resolve = (n) => (path.isAbsolute(n) ? n : path.join(dir, n))
      const small = fs.statSync(resolve(expected.smaller)).size
      const large = fs.statSync(resolve(expected.larger)).size
      const limit = expected.below ? fs.statSync(resolve(expected.below)).size : null
      info = { small, large, limit }
      checks.push(check('quality lowers size', small < large, `${small} B < ${large} B`))
      if (limit) checks.push(check('smaller than input', small < limit, `${small} B < input ${limit} B`))
      if (expected.minRatio) checks.push(check('size ratio plausible', large / Math.max(1, small) >= expected.minRatio, `${(large / small).toFixed(2)}x >= ${expected.minRatio}x`))
    } else if (kind === 'uuid-list') {
      const text = read(file).toString('utf8')
      const values = text.split(/\s+/).filter(Boolean)
      const v4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      const valid = values.filter((v) => v4.test(v))
      info = { count: values.length, valid: valid.length, unique: new Set(values).size }
      checks.push(check('line count', values.length === (expected.count ?? 10), `${values.length} vs ${expected.count}`))
      checks.push(check('all v4 format', valid.length === values.length, `${valid.length}/${values.length} match v4 pattern`))
      checks.push(check('no duplicates', new Set(values).size === values.length, `${new Set(values).size} unique`))
    } else if (kind === 'gif-delays') {
      const dir = expected.fixtures || path.dirname(file)
      const outFrames = gifFrameDelays(file)
      const inFrames = gifFrameDelays(path.join(dir, expected.against))
      const factor = expected.factor ?? 1
      const predicted = inFrames.map((f) => Math.max(20, Math.round(f.delayMs / factor)))
      const deltas = outFrames.map((f, i) => (predicted[i] === undefined ? null : f.delayMs - predicted[i]))
      info = { in: inFrames.map((f) => f.delayMs), out: outFrames.map((f) => f.delayMs), factor, predicted }
      checks.push(check('frame count preserved', outFrames.length === inFrames.length, `${outFrames.length} vs ${inFrames.length}`))
      checks.push(check('per-frame delay scaled', deltas.every((d) => d !== null && Math.abs(d) <= 10), `out ${info.out.join(',')} vs predicted ${predicted.join(',')} (ms)`))
      info.meanDelay = {
        in: Math.round(inFrames.reduce((a, b) => a + b.delayMs, 0) / Math.max(1, inFrames.length)),
        out: Math.round(outFrames.reduce((a, b) => a + b.delayMs, 0) / Math.max(1, outFrames.length)),
      }
    } else if (kind === 'audio-signal') {
      const dir = expected.fixtures || path.dirname(file)
      const out = readWav(file)
      const ref = expected.against ? readWav(path.join(dir, expected.against)) : null
      const outAtRef = ref ? resample(out.samples, out.rate, ref.rate) : out.samples
      info = { outRate: out.rate, refRate: ref?.rate ?? null, outDuration: out.duration, refDuration: ref?.duration ?? null }
      if (expected.mode === 'reverse') {
        const reversed = Float32Array.from(ref.samples).reverse()
        const cRev = bestCorrelation(reversed, outAtRef)
        const cFwd = bestCorrelation(ref.samples, outAtRef)
        info.corrReversed = Number(cRev.corr.toFixed(4))
        info.corrForward = Number(cFwd.corr.toFixed(4))
        checks.push(check('matches reversed input', cRev.corr > 0.9, `corr ${cRev.corr.toFixed(3)} > 0.9`))
        checks.push(check('differs from forward input', cRev.corr > cFwd.corr + 0.2, `rev ${cRev.corr.toFixed(3)} vs fwd ${cFwd.corr.toFixed(3)}`))
        checks.push(check('duration preserved', Math.abs(out.duration - ref.duration) < 0.05, `${out.duration.toFixed(3)}s vs ${ref.duration.toFixed(3)}s`))
      } else if (expected.mode === 'trim') {
        const want = expected.duration
        const c = bestCorrelation(ref.samples, outAtRef)
        info.corr = Number(c.corr.toFixed(4))
        checks.push(check('trimmed duration', Math.abs(out.duration - want) <= 0.05, `${out.duration.toFixed(3)}s vs ${want}s`))
        checks.push(check('content is a prefix of input', c.corr > 0.9, `corr ${c.corr.toFixed(3)}`))
      } else if (expected.mode === 'volume') {
        const inRms = rms(ref.samples)
        const outRms = rms(outAtRef)
        const ratio = outRms / inRms
        info.rmsIn = Number(inRms.toFixed(4))
        info.rmsOut = Number(outRms.toFixed(4))
        info.ratio = Number(ratio.toFixed(3))
        checks.push(check('gain applied', Math.abs(ratio - expected.factor) <= expected.tolerance, `${ratio.toFixed(3)} vs ${expected.factor}`))
        checks.push(check('duration preserved', Math.abs(out.duration - ref.duration) < 0.05, `${out.duration.toFixed(3)}s`))
      } else if (expected.mode === 'gain-ratio') {
        // Same MP3, same decode, same resample: only the gain differs, so the
        // ratio between the two runs isolates the volume stage from every other
        // step that made the input-to-output comparison loose.
        const dir = path.dirname(file)
        const half = readWav(path.join(dir, expected.half))
        const unity = readWav(file)
        const rHalf = rms(half.samples)
        const rUnity = rms(unity.samples)
        const ratio = rUnity > 0 ? rHalf / rUnity : 0
        info = {
          rms50: Number(rHalf.toFixed(5)),
          rms100: Number(rUnity.toFixed(5)),
          ratio: Number(ratio.toFixed(4)),
          tolerance: expected.tolerance,
          rate: unity.rate,
        }
        checks.push(check('100% run carries signal', rUnity > 0.01, `rms ${rUnity.toFixed(4)}`))
        checks.push(check('50% vs 100% gain ratio', Math.abs(ratio - expected.factor) <= expected.tolerance, `${ratio.toFixed(4)} vs ${expected.factor} ±${expected.tolerance}`))
        checks.push(check('both runs same sample rate', half.rate === unity.rate, `${half.rate} vs ${unity.rate}`))
        checks.push(check('both runs same length', Math.abs(half.duration - unity.duration) < 0.02, `${half.duration.toFixed(3)}s vs ${unity.duration.toFixed(3)}s`))
      } else if (expected.mode === 'equalizer') {
        const band = expected.band
        const before = magnitudeAt(ref.samples, ref.rate, band)
        const after = magnitudeAt(outAtRef, ref.rate, band)
        const ratio = after / before
        info.band = band
        info.magBefore = Number(before.toFixed(5))
        info.magAfter = Number(after.toFixed(5))
        info.bandRatio = Number(ratio.toFixed(3))
        checks.push(check(`band ${band} Hz boosted`, ratio >= expected.minRatio, `${ratio.toFixed(2)}x >= ${expected.minRatio}x`))
        const otherBefore = magnitudeAt(ref.samples, ref.rate, expected.controlBand)
        const otherAfter = magnitudeAt(outAtRef, ref.rate, expected.controlBand)
        const controlRatio = otherAfter / otherBefore
        info.controlBand = expected.controlBand
        info.controlRatio = Number(controlRatio.toFixed(3))
        checks.push(check(`control band ${expected.controlBand} Hz not boosted`, controlRatio < 1.15, `${controlRatio.toFixed(2)}x < 1.15x`))
      } else if (expected.mode === 'mixer') {
        const n = Math.max(ref.samples.length, 0)
        const sum = new Float32Array(n)
        for (let i = 0; i < n; i++) sum[i] = ref.samples[i]
        const second = readWav(path.join(dir, expected.other))
        for (let i = 0; i < Math.max(0, second.samples.length); i++) {
          if (i < n) sum[i] += second.samples[i]
        }
        const c = bestCorrelation(sum, outAtRef)
        info.corr = Number(c.corr.toFixed(4))
        checks.push(check('output is the sum of both tracks', c.corr > 0.9, `corr ${c.corr.toFixed(3)}`))
        checks.push(check('longest track governs duration', Math.abs(out.duration - Math.max(ref.duration, second.duration)) < 0.1, `${out.duration.toFixed(3)}s`))
      } else if (expected.mode === 'joiner') {
        for (const w of expected.windows) {
          const refW = readWav(path.join(dir, w.against))
          const startI = Math.floor(w.from * out.rate)
          const endI = Math.floor(w.to * out.rate)
          const slice = out.samples.subarray(startI, endI)
          const refAtOutRate = resample(refW.samples, refW.rate, out.rate)
          const c = bestCorrelation(refAtOutRate, slice)
          checks.push(check(`window ${w.from}-${w.to}s matches ${w.against}`, c.corr > 0.9, `corr ${c.corr.toFixed(3)}`))
        }
        checks.push(check('total duration', Math.abs(out.duration - expected.duration) < 0.1, `${out.duration.toFixed(3)}s vs ${expected.duration}s`))
      } else {
        throw new Error(`unknown audio mode: ${expected.mode}`)
      }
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
