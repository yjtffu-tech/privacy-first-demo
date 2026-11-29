/**
 * media.mjs — content-level readers used by the E2E validators.
 *
 * Header checks prove a file opens. These helpers prove the file holds what the
 * tool claims to have written: decoded QR/barcode payloads, pixel colours in a
 * known region, per-frame GIF delays, PCM signal relationships.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'
import { createRequire } from 'node:module'
import { decompressFrames, parseGIF } from 'gifuct-js'

// exifr ships CJS; resolving from the project root keeps the ESM entry working.
const projectRoot = fileURLToPath(new URL('../..', import.meta.url))
const requireFromRoot = createRequire(path.join(projectRoot, 'package.json'))
const exifr = requireFromRoot('exifr')

export function readPng(file) {
  return PNG.sync.read(fs.readFileSync(file))
}

/**
 * Width and height from a JPEG's SOF marker.
 *
 * The canvas path re-encodes to JPEG, so the acceptance check needs the output
 * dimensions without pulling in a decoder: walk the segments until a SOFn
 * marker, which stores height then width as big-endian 16-bit.
 */
export function jpegSize(file) {
  const b = fs.readFileSync(file)
  if (b[0] !== 0xff || b[1] !== 0xd8) throw new Error('not a JPEG')
  let off = 2
  while (off + 9 < b.length) {
    if (b[off] !== 0xff) {
      off++
      continue
    }
    const marker = b[off + 1]
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      off += 2
      continue
    }
    const len = b.readUInt16BE(off + 2)
    const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc
    if (isSof) {
      return { height: b.readUInt16BE(off + 5), width: b.readUInt16BE(off + 7), marker: marker.toString(16) }
    }
    off += 2 + len
  }
  throw new Error('no SOF marker found')
}

/** Mean RGB of a rectangle, ignoring alpha. */
export function meanColor(png, x, y, w, h) {
  let r = 0
  let g = 0
  let b = 0
  let n = 0
  for (let yy = Math.max(0, y); yy < Math.min(png.height, y + h); yy++) {
    for (let xx = Math.max(0, x); xx < Math.min(png.width, x + w); xx++) {
      const i = (yy * png.width + xx) * 4
      r += png.data[i]
      g += png.data[i + 1]
      b += png.data[i + 2]
      n++
    }
  }
  return n ? { r: Math.round(r / n), g: Math.round(g / n), b: Math.round(b / n), pixels: n } : null
}

export function decodeQr(file) {
  const png = readPng(file)
  const rgba = new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.length)
  const result = jsQR(rgba, png.width, png.height)
  return result ? { text: result.data, width: png.width, height: png.height } : { text: null, width: png.width, height: png.height }
}

// @zxing/library 0.23 ships core classes as CJS modules without an exports map;
// the ESM entry only re-exports browser readers, so load the core files directly.
const zxReq = createRequire(new URL('../..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') + 'node_modules/@zxing/library/cjs/index.js')
const zxCtor = (name) => {
  const mod = zxReq(`./core/${name}`)
  return mod.default || mod[name] || mod
}

export function decodeBarcode(file) {
  const png = readPng(file)
  const { width, height, data } = png
  const luminances = new Int32Array(width * height)
  for (let i = 0; i < width * height; i++) {
    const o = i * 4
    luminances[i] = (255 << 24) | (data[o] << 16) | (data[o + 1] << 8) | data[o + 2]
  }
  const RGBLuminanceSource = zxCtor('RGBLuminanceSource')
  const HybridBinarizer = zxCtor('common/HybridBinarizer')
  const BinaryBitmap = zxCtor('BinaryBitmap')
  const MultiFormatReader = zxCtor('MultiFormatReader')
  const DecodeHintType = zxCtor('DecodeHintType')
  const BarcodeFormat = zxCtor('BarcodeFormat')
  const source = new RGBLuminanceSource(luminances, width, height)
  const bitmap = new BinaryBitmap(new HybridBinarizer(source))
  const hints = new Map()
  hints.set(DecodeHintType.TRY_HARDER, true)
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.CODE_128, BarcodeFormat.CODE_39, BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.QR_CODE])
  const reader = new MultiFormatReader()
  try {
    const result = reader.decode(bitmap, hints)
    const fmt = result.getBarcodeFormat()
    return { text: result.getText(), format: typeof fmt === 'number' ? BarcodeFormat[fmt] : String(fmt) }
  } catch (error) {
    return { text: null, error: error?.message || String(error) }
  } finally {
    reader.reset?.()
  }
}

/** Frames with their per-frame delay in milliseconds (gifuct reports centiseconds). */
export function gifFrameDelays(file) {
  const buf = fs.readFileSync(file)
  const frames = decompressFrames(parseGIF(buf), true)
  return frames.map((f) => ({ delayMs: (f.delay || 0) * 10, disposal: f.disposalType, width: f.dims.width, height: f.dims.height }))
}

/** 16-bit PCM WAV → mono float samples plus header facts. */
export function readWav(file) {
  const b = fs.readFileSync(file)
  if (b.subarray(0, 4).toString() !== 'RIFF' || b.subarray(8, 12).toString() !== 'WAVE') throw new Error('not a RIFF/WAVE file')
  let off = 12
  let fmt = null
  let dataOff = 0
  let dataLen = 0
  while (off + 8 <= b.length) {
    const id = b.subarray(off, off + 4).toString()
    const size = b.readUInt32LE(off + 4)
    if (id === 'fmt ') {
      fmt = {
        format: b.readUInt16LE(off + 8),
        channels: b.readUInt16LE(off + 10),
        rate: b.readUInt32LE(off + 12),
        bits: b.readUInt16LE(off + 22),
      }
    }
    if (id === 'data') {
      dataOff = off + 8
      dataLen = size
    }
    off += 8 + size + (size % 2)
  }
  if (!fmt) throw new Error('WAVE fmt chunk missing')
  if (fmt.bits !== 16) throw new Error(`expected 16-bit PCM, got ${fmt.bits}-bit`)
  const frames = Math.floor(dataLen / (fmt.channels * 2))
  const samples = new Float32Array(frames)
  for (let i = 0; i < frames; i++) {
    let sum = 0
    for (let c = 0; c < fmt.channels; c++) sum += b.readInt16LE(dataOff + (i * fmt.channels + c) * 2) / 32768
    samples[i] = sum / fmt.channels
  }
  return { ...fmt, frames, duration: frames / fmt.rate, samples }
}

export function rms(samples) {
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i]
  return Math.sqrt(sum / Math.max(1, samples.length))
}

export function peak(samples) {
  let p = 0
  for (let i = 0; i < samples.length; i++) p = Math.max(p, Math.abs(samples[i]))
  return p
}

/** Goertzel magnitude at one frequency — enough to compare EQ bands. */
export function magnitudeAt(samples, rate, freq) {
  const n = samples.length
  const k = Math.round((n * freq) / rate)
  const omega = (2 * Math.PI * k) / n
  const coeff = 2 * Math.cos(omega)
  let s0 = 0
  let s1 = 0
  let s2 = 0
  for (let i = 0; i < n; i++) {
    s0 = samples[i] + coeff * s1 - s2
    s2 = s1
    s1 = s0
  }
  return Math.sqrt(s1 * s1 + s2 * s2 - coeff * s1 * s2) / n
}

/** Normalised correlation of b against a at the best small lag (resampling-safe). */
export function bestCorrelation(a, b, maxLag = 64) {
  const n = Math.min(a.length, b.length) - maxLag
  if (n <= 0) return { corr: 0, lag: 0 }
  const seg = (arr, start) => arr.subarray(start, start + n)
  let best = { corr: -1, lag: 0 }
  for (let lag = -maxLag; lag <= maxLag; lag += 1) {
    const startA = Math.max(0, lag)
    const startB = Math.max(0, -lag)
    const x = seg(a, startA)
    const y = seg(b, startB)
    let dot = 0
    let na = 0
    let nb = 0
    for (let i = 0; i < n; i++) {
      dot += x[i] * y[i]
      na += x[i] * x[i]
      nb += y[i] * y[i]
    }
    const corr = dot / Math.sqrt(Math.max(1e-12, na * nb))
    if (corr > best.corr) best = { corr, lag }
  }
  return best
}

/** Bytes that only appear in container headers, used to prove "no EXIF survived". */
export function hasExif(file) {
  const b = fs.readFileSync(file)
  if (b[0] === 0xff && b[1] === 0xd8) {
    // Walk APP segments: EXIF lives in APP1 with the "Exif\0\0" identifier.
    let off = 2
    while (off + 4 < b.length) {
      if (b[off] !== 0xff) break
      const marker = b[off + 1]
      const size = b.readUInt16BE(off + 2)
      if (marker === 0xe1 && b.subarray(off + 4, off + 10).toString('latin1').startsWith('Exif')) return true
      off += 2 + size
    }
    return false
  }
  if (b[0] === 0x89 && b.subarray(1, 4).toString('latin1') === 'PNG') {
    // PNG carries metadata in eXIf (or legacy tEXt/iTXt/XML:com.adobe.xmp) chunks.
    return b.includes(Buffer.from('eXIf', 'latin1')) || b.includes(Buffer.from('XML:com.adobe.xmp', 'latin1'))
  }
  return b.includes(Buffer.from('Exif\0\0', 'latin1'))
}

/**
 * Read metadata with an actual EXIF parser, not a byte scan.
 *
 * Two-sided evidence needs both halves: the fixture must parse to real EXIF and
 * GPS coordinates, the output must parse to none of it. PNG IHDR fields are
 * excluded from the tag list because exifr reports them for any PNG and they
 * say nothing about metadata.
 */
export async function readExifMeta(file) {
  const buf = fs.readFileSync(file)
  let gps = null
  try {
    gps = await exifr.gps(buf)
  } catch {
    gps = null
  }
  let parsed = null
  try {
    parsed = await exifr.parse(buf, { tiff: true, exif: true, gps: true, ifd0: true, interop: false, makernote: false })
  } catch {
    parsed = null
  }
  const PNG_ONLY = new Set(['ImageWidth', 'ImageHeight', 'BitDepth', 'ColorType', 'Compression', 'Filter', 'Interlace'])
  const tags = parsed ? Object.keys(parsed).filter((k) => !PNG_ONLY.has(k)) : []
  const pick = (k) => (parsed ? parsed[k] : undefined)
  return {
    gps: gps || null,
    tags,
    make: pick('Make') ?? null,
    model: pick('Model') ?? null,
    dateTimeOriginal: pick('DateTimeOriginal') ?? null,
    gpsLatitude: pick('GPSLatitude') ?? null,
    gpsLongitude: pick('GPSLongitude') ?? null,
  }
}
