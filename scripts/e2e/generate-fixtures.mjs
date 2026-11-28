/**
 * Generate deterministic synthetic inputs for first-launch E2E checks.
 * These are functional fixtures only — no production numbers are derived from them.
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import gifenc from 'gifenc'

const out = process.argv[2]
if (!out) throw new Error('usage: node generate-fixtures.mjs <output-dir>')
fs.mkdirSync(out, { recursive: true })

const crcTable = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()
function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}
function makePng(width, height, pixel) {
  const raw = Buffer.alloc(height * (1 + width * 3))
  for (let y = 0; y < height; y++) {
    const row = y * (1 + width * 3)
    raw[row] = 0
    for (let x = 0; x < width; x++) {
      const [r, g, b] = pixel(x, y)
      raw[row + 1 + x * 3] = r
      raw[row + 2 + x * 3] = g
      raw[row + 3 + x * 3] = b
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}
function write(name, data) {
  fs.writeFileSync(path.join(out, name), data)
  console.log(`${name}: ${data.length} bytes`)
}

// Image fixtures: 800x600 gradient with a distinct corner, easy to verify geometry.
const photo = makePng(800, 600, (x, y) => [
  (x * 255) / 800,
  (y * 255) / 600,
  ((x + y) * 255) / 1400,
])
write('photo.png', photo)

// 1x1 JPEG with an EXIF APP1 segment, for metadata stripping verification.
const baseJpeg = Buffer.from(
  '/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCABAAEADASIAAhEBAxEB/8QAGAABAQEBAQAAAAAAAAAAAAAAAAkIBwb/xAAsEAABAQUECQUAAAAAAAAAAAAAAgEDBAYIBxIUGAUREzhXhKW00xUhIjFR/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAUGB//EACoRAAECBAMGBwAAAAAAAAAAAAEAAwIEBREGFiE0NVFScpFBYYGxstHS/9oADAMBAAIRAxEAPwDy4BtWnanax2erHZfmqapPx2lI7F7d/wCoRTq/cinqE/FD1KWakoSz2Yz6/TdarVWaOyH3wSCbaWvexPiRwWbSUk5PuFtsgEC+vp5HisVAo5lJp84f9VjvMMpNPnD/AKrHeYn8807kj7Q/pNMtzXND3P0pxgo5lJp84f8AVY7zDKTT5w/6rHeYM807kj7Q/pGW5rmh7n6U4wbVqJp2sdkWx2YJqlWT8DpSBwmwf+oRT25finSFfFb1SW60rUz3Y37/AExUUFKqrNYZL7AIANtbXvYHwJ4pXOyTkg4G3CCSL6evkOCFHKSd3yVOe75+TjKOUk7vkqc93z8n8c7ug6x8Yk0w3tUXSfcLr4AMqVqgABC5BVtu+TXyPfOCcZRyrbd8mvke+cE4zVcDbuj6z8YVFYk2qHpHuUKOUk7vkqc93z8nGUcpJ3fJU57vn4Y53dB1j4xIw3tUXSfcLr4AMqVqgABC5BVtu+TXyPfOCcZRyrbd8mvke+cE4zVcDbuj6z8YVFYk2qHpHuUNq07VE2OyLY7L8qzVOGB0pA4vbuPT4p7cvxT1afkh0pLdaVpb7Nb9/pioFBVaUzWGQw+SADfS172I8QeKVyU65IOFxsAki2vp5jgqOZtqfOIHSo7wjNtT5xA6VHeEnGCfyNTuePvD+U0zJNcsPY/ao5m2p84gdKjvCM21PnEDpUd4ScYDI1O54+8P5RmSa5Yex+1tWomomx2erHZglWVZwx2lI7CbBx6fFOr9yKdLV8lukpZqShTfdrPr9MVAFBSqUzR2SwwSQTfW172A8AOCVzs65PuBxwAEC2nr5niv/9k=',
  'base64',
)
const exifText = Buffer.from('Exif\0\0II*\0CAMERA-SERIAL-GPS-TEST', 'latin1')
const app1 = Buffer.concat([
  Buffer.from([0xff, 0xe1]),
  Buffer.from([((exifText.length + 2) >> 8) & 0xff, (exifText.length + 2) & 0xff]),
  exifText,
])
write('exif.jpg', Buffer.concat([baseJpeg.subarray(0, 2), app1, baseJpeg.subarray(2)]))

// WAV fixtures: 44.1 kHz, 16-bit PCM, mono.
function makeWav(seconds, freq, amp = 0.35) {
  const rate = 44100
  const samples = rate * seconds
  const pcm = Buffer.alloc(samples * 2)
  for (let i = 0; i < samples; i++) {
    const v = Math.round(Math.sin((2 * Math.PI * freq * i) / rate) * amp * 32767)
    pcm.writeInt16LE(v, i * 2)
  }
  const hdr = Buffer.alloc(44)
  hdr.write('RIFF', 0)
  hdr.writeUInt32LE(36 + pcm.length, 4)
  hdr.write('WAVE', 8)
  hdr.write('fmt ', 12)
  hdr.writeUInt32LE(16, 16)
  hdr.writeUInt16LE(1, 20)
  hdr.writeUInt16LE(1, 22)
  hdr.writeUInt32LE(rate, 24)
  hdr.writeUInt32LE(rate * 2, 28)
  hdr.writeUInt16LE(2, 32)
  hdr.writeUInt16LE(16, 34)
  hdr.write('data', 36)
  hdr.writeUInt32LE(pcm.length, 40)
  return Buffer.concat([hdr, pcm])
}
write('tone-a.wav', makeWav(2, 440))
write('tone-b.wav', makeWav(1.5, 660))

// Animated GIF, 3 frames.
const { GIFEncoder, quantize, applyPalette } = gifenc
const gif = GIFEncoder()
const w = 64
const h = 64
for (let frame = 0; frame < 3; frame++) {
  const rgba = new Uint8Array(w * h * 4)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const on = ((x + frame * 12) % 32) < 16 && y > 8 && y < 56
      rgba[i] = on ? 240 : 20
      rgba[i + 1] = on ? 80 : 20
      rgba[i + 2] = on ? 40 : 20
      rgba[i + 3] = 255
    }
  }
  const palette = quantize(rgba, 64)
  gif.writeFrame(applyPalette(rgba, palette), w, h, { palette, delay: 120 })
}
gif.finish()
write('animated.gif', Buffer.from(gif.bytes()))

// PDF helpers.
async function savePdf(name, build) {
  const doc = await PDFDocument.create()
  await build(doc)
  write(name, Buffer.from(await doc.save()))
  return doc
}
const rasterTextLike = makePng(220, 300, (x, y) => {
  const line = Math.floor(y / 18)
  const dark = (line % 3 !== 0 && y % 18 < 8 && x > 18 && x < 190) || y % 18 >= 15
  return dark ? [30, 30, 30] : [250, 250, 250]
})
// Dithered gradient: lossless PNG stays large, lossy JPEG at low quality shrinks sharply.
const albumPhotoLike = makePng(720, 520, (x, y) => {
  const base = Math.floor(30 + (x / 720) * 170 + (y / 520) * 35)
  const dither = ((x * 17 + y * 31) % 13) - 6
  const v = Math.max(0, Math.min(255, base + dither))
  return [v, 255 - v, Math.floor(v / 2) + 40]
})

// Text layer only on the middle page: proves start/middle/end sampling.
await savePdf('text-middle.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (let i = 0; i < 12; i++) {
    const page = doc.addPage([300, 400])
    if (i === 6) page.drawText('Middle page selectable text', { x: 24, y: 300, size: 14, font, color: rgb(0, 0, 0) })
    else page.drawText('', { x: 0, y: 0, size: 1, font })
  }
})
await savePdf('text-layer.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (let i = 0; i < 3; i++) {
    const page = doc.addPage([300, 400])
    page.drawText(`Selectable text page ${i + 1}`, { x: 24, y: 320, size: 16, font, color: rgb(0, 0, 0) })
  }
})
await savePdf('scanned.pdf', async (doc) => {
  const img = await doc.embedPng(rasterTextLike)
  for (let i = 0; i < 3; i++) {
    const page = doc.addPage([300, 400])
    page.drawImage(img, { x: 20, y: 50, width: 260, height: 350 })
  }
})
await savePdf('album.pdf', async (doc) => {
  const img = await doc.embedPng(albumPhotoLike)
  for (let i = 0; i < 3; i++) {
    const page = doc.addPage([360, 260])
    page.drawImage(img, { x: 0, y: 0, width: 360, height: 260 })
  }
})
await savePdf('merge-a.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const p = doc.addPage([300, 400])
  p.drawText('Merge source A', { x: 30, y: 300, font, size: 18 })
})
await savePdf('merge-b.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const p = doc.addPage([300, 400])
  p.drawText('Merge source B', { x: 30, y: 300, font, size: 18 })
})
await savePdf('split-source.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (let i = 0; i < 3; i++) {
    const p = doc.addPage([300, 400])
    p.drawText(`Split page ${i + 1}`, { x: 30, y: 300, font, size: 18 })
  }
})
await savePdf('protect-source.pdf', async (doc) => {
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const p = doc.addPage([300, 400])
  p.drawText('Protected document', { x: 30, y: 300, font, size: 18 })
})
console.log('fixtures generated in', out)
