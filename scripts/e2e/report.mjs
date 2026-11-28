import fs from 'node:fs'
import path from 'node:path'
import { validateDownload } from './validate.mjs'

const out = process.argv[2]
if (!out) throw new Error('usage: node report.mjs <output-dir>')
const reportPath = path.join(out, 'validation-report.json')
const expectations = {
  'compress-image-size.jpg': ['image', { format: 'jpeg', width: 800, height: 600 }],
  'image-cropper.png': ['image', { format: 'png', width: 400, height: 300 }],
  'exif-remover.png': ['image', { format: 'png', noExif: true }],
  'qr-code.png': ['image', { format: 'png', width: 320, height: 320 }],
  'barcode-generator.png': ['image', { format: 'png' }],
  'uuid-generator.txt': ['text', { includes: '-' }],
  'protected.pdf': ['pdf', { encrypted: true, pages: 1, password: 'E2E-pass-2026' }],
  'extracted-images.zip': ['zip-images', { minEntries: 3 }],
  'pdf-merge.pdf': ['pdf', { pages: 2 }],
  'pdf-split.pdf': ['pdf', { pages: 1 }],
  'pdf-compress-text.pdf': ['pdf', { pages: 12 }],
  'pdf-compress-scanned.pdf': ['pdf', { pages: 3 }],
  'pdf-compress-album.pdf': ['pdf', { pages: 3 }],
  'trim-audio.wav': ['audio', { minDuration: 0.9, maxDuration: 1.02 }],
  'audio-equalizer.wav': ['audio', { minDuration: 1.5 }],
  'reverse-audio.wav': ['audio', { minDuration: 1.5 }],
  'audio-mixer.wav': ['audio', { minDuration: 1.5 }],
  'change-audio-volume.wav': ['audio', { minDuration: 1.5 }],
  'audio-joiner.wav': ['audio', { minDuration: 3 }],
  'gif-speed.gif': ['gif', { minFrames: 1 }],
}

const results = {}
for (const [file, [kind, expected]] of Object.entries(expectations)) {
  const full = path.join(out, file)
  if (!fs.existsSync(full)) {
    results[file] = { pass: false, skipped: true, reason: 'download not produced' }
    continue
  }
  results[file] = { kind, expected, ...await validateDownload(kind, full, expected) }
}
fs.writeFileSync(reportPath, JSON.stringify(results, null, 2))
const ok = Object.values(results).filter((r) => r.pass).length
console.log(`validation: ${ok}/${Object.keys(results).length} produced outputs pass`)
for (const [name, r] of Object.entries(results)) {
  if (!r.pass) console.log(` - ${name}: ${r.reason || r.checks?.filter((c) => !c.pass).map((c) => c.name + '=' + c.detail).join('; ')}`)
}
console.log('report:', reportPath)
