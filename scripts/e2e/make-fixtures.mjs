/**
 * make-fixtures.mjs — regenerate the test fixtures that need exact properties.
 *
 * The default fixture set was hand-made and two of them were too weak to prove
 * anything: exif.jpg is not a parseable JPEG (no EXIF reader can read it), and
 * photo.png has no known colours, so a crop test can only assert dimensions.
 * This script builds fixtures whose content is known in advance:
 *
 *   exif-gps.jpg     real baseline JPEG, EXIF + GPS, 480x360
 *   color-blocks.png 600x400, four solid quadrants (red/green/blue/yellow)
 *   tone-a.mp3       MP3 encoding of tone-a.wav (44.1 kHz mono 128 kbps)
 *   not-an-image.txt plain text, for wrong-input tests
 *   broken.json      invalid JSON, for the formatter error path
 *
 * Usage: node make-fixtures.mjs [fixturesDir]
 */
import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'
import jpeg from 'jpeg-js'
import piexif from 'piexifjs'
import { createRequire } from 'node:module'

// lamejs's ESM entry assumes the browser globals its own modules attach to
// window; loading the parts explicitly keeps the encoder usable in Node.
const require = createRequire(import.meta.url)
globalThis.MPEGMode = require('lamejs/src/js/MPEGMode')
globalThis.Lame = require('lamejs/src/js/Lame')
globalThis.BitStream = require('lamejs/src/js/BitStream')
globalThis.Encoder = require('lamejs/src/js/Encoder')
const lamejs = require('lamejs')

const dir = process.argv[2] || path.resolve(import.meta.dirname, '../../../../e2e-fixtures')
if (!fs.existsSync(dir)) throw new Error(`fixtures dir not found: ${dir}`)

// --- exif-gps.jpg: crop the centre of photo.png, encode as JPEG, inject EXIF+GPS
{
  const src = PNG.sync.read(fs.readFileSync(path.join(dir, 'photo.png')))
  const w = 480
  const h = 360
  const ox = Math.max(0, Math.floor((src.width - w) / 2))
  const oy = Math.max(0, Math.floor((src.height - h) / 2))
  const out = { width: w, height: h, data: Buffer.alloc(w * h * 4) }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const s = ((oy + y) * src.width + (ox + x)) * 4
      const d = (y * w + x) * 4
      out.data[d] = src.data[s]
      out.data[d + 1] = src.data[s + 1]
      out.data[d + 2] = src.data[s + 2]
      out.data[d + 3] = 255
    }
  }
  const raw = jpeg.encode(out, 85).data
  const exifObj = {
    '0th': {
      [piexif.ImageIFD.Make]: 'LeyunTest',
      [piexif.ImageIFD.Model]: 'E2E-Cam',
      [piexif.ImageIFD.Software]: 'fixture-gen',
      [piexif.ImageIFD.DateTime]: '2026:11:28 10:00:00',
      [piexif.ImageIFD.Orientation]: 1,
    },
    Exif: {
      [piexif.ExifIFD.DateTimeOriginal]: '2026:11:28 10:00:00',
      [piexif.ExifIFD.LensModel]: 'E2E-50mm',
      [piexif.ExifIFD.ISOSpeedRatings]: 200,
    },
    GPS: {
      [piexif.GPSIFD.GPSVersionID]: [2, 3, 0, 0],
      [piexif.GPSIFD.GPSLatitudeRef]: 'N',
      [piexif.GPSIFD.GPSLatitude]: [
        [22, 1],
        [34, 1],
        [21, 1],
      ],
      [piexif.GPSIFD.GPSLongitudeRef]: 'E',
      [piexif.GPSIFD.GPSLongitude]: [
        [113, 1],
        [56, 1],
        [8, 1],
      ],
    },
    '1st': {},
    thumbnail: null,
  }
  const exifBytes = piexif.dump(exifObj)
  const withExif = piexif.insert(exifBytes, 'data:image/jpeg;base64,' + raw.toString('base64'))
  const buf = Buffer.from(withExif.split(',')[1], 'base64')
  fs.writeFileSync(path.join(dir, 'exif-gps.jpg'), buf)
  console.log('exif-gps.jpg', buf.length, 'bytes')
}

// --- color-blocks.png: four solid quadrants, colours known at any pixel
{
  const w = 600
  const h = 400
  const png = new PNG({ width: w, height: h })
  const colours = [
    [255, 0, 0], // top-left red
    [0, 255, 0], // top-right green
    [0, 0, 255], // bottom-left blue
    [255, 255, 0], // bottom-right yellow
  ]
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const q = (y < h / 2 ? 0 : 2) + (x < w / 2 ? 0 : 1)
      const c = colours[q]
      const i = (y * w + x) * 4
      png.data[i] = c[0]
      png.data[i + 1] = c[1]
      png.data[i + 2] = c[2]
      png.data[i + 3] = 255
    }
  }
  const buf = PNG.sync.write(png)
  fs.writeFileSync(path.join(dir, 'color-blocks.png'), buf)
  console.log('color-blocks.png', buf.length, 'bytes')
}

// --- tone-a.mp3: same signal as tone-a.wav, different container
{
  const wav = fs.readFileSync(path.join(dir, 'tone-a.wav'))
  let off = 12
  let dataOff = 0
  let dataLen = 0
  let channels = 1
  while (off + 8 <= wav.length) {
    const id = wav.subarray(off, off + 4).toString()
    const size = wav.readUInt32LE(off + 4)
    if (id === 'fmt ') channels = wav.readUInt16LE(off + 10)
    if (id === 'data') {
      dataOff = off + 8
      dataLen = size
    }
    off += 8 + size + (size % 2)
  }
  if (channels !== 1) throw new Error('tone-a.wav must be mono')
  const pcm = new Int16Array(dataLen / 2)
  for (let i = 0; i < pcm.length; i++) pcm[i] = wav.readInt16LE(dataOff + i * 2)
  const enc = new lamejs.Mp3Encoder(1, 44100, 128)
  const chunks = []
  const block = 1152
  for (let i = 0; i < pcm.length; i += block) {
    const part = pcm.subarray(i, i + block)
    const mp3 = enc.encodeBuffer(part)
    if (mp3.length) chunks.push(Buffer.from(mp3))
  }
  const tail = enc.flush()
  if (tail.length) chunks.push(Buffer.from(tail))
  const buf = Buffer.concat(chunks)
  fs.writeFileSync(path.join(dir, 'tone-a.mp3'), buf)
  console.log('tone-a.mp3', buf.length, 'bytes')
}

// --- sweep.wav: 1.5 s linear chirp 200 -> 2000 Hz with a decaying envelope.
// A pure sine cannot prove reversal (time-reversed sine is a phase-shifted sine),
// so the reverse test needs a signal whose direction is audible in the samples.
{
  const rate = 44100
  const seconds = 1.5
  const n = Math.round(rate * seconds)
  const data = Buffer.alloc(44 + n * 2)
  data.write('RIFF', 0)
  data.writeUInt32LE(36 + n * 2, 4)
  data.write('WAVE', 8)
  data.write('fmt ', 12)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(rate, 24)
  data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(n * 2, 40)
  let phase = 0
  for (let i = 0; i < n; i++) {
    const t = i / rate
    const freq = 200 + (1800 * t) / seconds
    phase += (2 * Math.PI * freq) / rate
    const env = Math.pow(1 - t / seconds, 1.5) * 0.6
    data.writeInt16LE(Math.round(Math.sin(phase) * env * 32767), 44 + i * 2)
  }
  fs.writeFileSync(path.join(dir, 'sweep.wav'), data)
  console.log('sweep.wav', data.length, 'bytes')
}

// --- tone-eq.wav: 2 s of 60 Hz + 440 Hz, equal amplitude, for EQ band checks
{
  const rate = 44100
  const n = rate * 2
  const data = Buffer.alloc(44 + n * 2)
  data.write('RIFF', 0)
  data.writeUInt32LE(36 + n * 2, 4)
  data.write('WAVE', 8)
  data.write('fmt ', 12)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(rate, 24)
  data.writeUInt32LE(rate * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) {
    const t = i / rate
    const v = 0.3 * Math.sin(2 * Math.PI * 60 * t) + 0.3 * Math.sin(2 * Math.PI * 440 * t)
    data.writeInt16LE(Math.round(v * 32767), 44 + i * 2)
  }
  fs.writeFileSync(path.join(dir, 'tone-eq.wav'), data)
  console.log('tone-eq.wav', data.length, 'bytes')
}

// --- text-image.pdf: selectable text plus large photo pages, so flattening
// both removes the text layer and lands well under 90% of the original size.
// A pure text PDF cannot demonstrate this: rasterising it makes the file bigger.
{
  const { PDFDocument, StandardFonts, rgb } = await import('@cantoo/pdf-lib')
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const W = 1600
  const H = 1200
  // Deterministic high-frequency content: JPEG at 92 stays large, a low-quality
  // raster of the same page does not, which is what the compression ratio needs.
  let seed = 20261128
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  for (let i = 1; i <= 4; i++) {
    const img = { width: W, height: H, data: Buffer.alloc(W * H * 4) }
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const o = (y * W + x) * 4
        const band = Math.floor((x + y + i * 40) / 40) % 2
        const n = rand() * 60
        img.data[o] = Math.min(255, band * 90 + n + (i * 30) % 160)
        img.data[o + 1] = Math.min(255, ((x * 255) / W) * 0.8 + n)
        img.data[o + 2] = Math.min(255, ((y * 255) / H) * 0.8 + n)
        img.data[o + 3] = 255
      }
    }
    const embedded = await doc.embedJpg(jpeg.encode(img, 92).data)
    const page = doc.addPage([595, 842])
    page.drawImage(embedded, { x: 36, y: 230, width: 523, height: 392 })
    page.drawText(`Page ${i} - selectable text sample for the text-loss test`, {
      x: 36,
      y: 190,
      size: 13,
      font,
      color: rgb(0.1, 0.1, 0.1),
    })
  }
  const bytes = await doc.save()
  fs.writeFileSync(path.join(dir, 'text-image.pdf'), bytes)
  console.log('text-image.pdf', bytes.length, 'bytes')
}

// --- wrong-input fixtures
fs.writeFileSync(path.join(dir, 'not-an-image.txt'), 'this is not an image\n')
fs.writeFileSync(path.join(dir, 'broken.json'), '{"a": 1, "b": [1,2,}')
console.log('not-an-image.txt / broken.json written')
