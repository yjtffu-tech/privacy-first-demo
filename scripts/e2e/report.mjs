import fs from 'node:fs'
import path from 'node:path'
import { validateDownload } from './validate.mjs'
import { hasExif } from './media.mjs'
import { readPng, meanColor, gifFrameDelays } from './media.mjs'

const out = process.argv[2]
if (!out) throw new Error('usage: node report.mjs <output-dir>')
const FIX = process.env.E2E_FIXTURES_DIR || path.resolve(out, '../../e2e-fixtures')
const reportPath = path.join(out, 'validation-report.json')

const expectations = {
  'compress-q30.jpg': ['image-size-order', { smaller: 'compress-q30.jpg', larger: 'compress-q90.jpg', below: path.join(FIX, 'photo.png'), minRatio: 1.4 }],
  'compress-q90.jpg': ['image', { format: 'jpeg', width: 800, height: 600 }],
  'crop-tl.png': ['image-region', { width: 150, height: 100, color: [255, 0, 0], tolerance: 10 }],
  'crop-br.png': ['image-region', { width: 150, height: 100, color: [255, 255, 0], tolerance: 10 }],
  'exif-stripped.png': ['image-no-exif', { source: path.join(FIX, 'exif-gps.jpg'), lat: 22.5725, lon: 113.9356, gpsTolerance: 0.001 }],
  'exif-stripped.jpg': ['image-no-exif', { container: 'jpeg', source: path.join(FIX, 'exif-gps.jpg'), lat: 22.5725, lon: 113.9356, gpsTolerance: 0.001 }],
  'exif-auto.jpg': ['image-no-exif', { container: 'jpeg', source: path.join(FIX, 'exif-gps.jpg'), lat: 22.5725, lon: 113.9356, gpsTolerance: 0.001 }],
  'qr-code.png': ['qr', { text: 'https://leyunke.com/e2e-qr', width: 320, height: 320 }],
  'qr-recovered.png': ['qr', { text: 'https://leyunke.com/recovered', width: 320, height: 320 }],
  'barcode-generator.png': ['barcode', { text: 'SAMPLE-123' }],
  'uuid-generator.txt': ['uuid-list', { count: 10 }],
  'protected.pdf': ['pdf', { encrypted: true, pages: 1, password: 'E2E-pass-2026', passwordRequired: true }],
  'extracted-images.zip': ['zip-images', { minEntries: 3 }],
  'pdf-merge.pdf': ['pdf', { pages: 2 }],
  'pdf-split.pdf': ['pdf', { pages: 1 }],
  'pdf-compress-text.pdf': ['pdf', { pages: 12 }],
  'pdf-compress-scanned.pdf': ['pdf', { pages: 3 }],
  'pdf-compress-album.pdf': ['pdf', { pages: 3 }],
  'pdf-compress-textloss.pdf': ['pdf', { pages: 4, noText: true, below: path.join(FIX, 'text-image.pdf'), maxRatio: 0.9 }],
  'trim-audio.wav': ['audio-signal', { mode: 'trim', against: 'tone-a.wav', duration: 1.0, fixtures: FIX }],
  'audio-equalizer.wav': ['audio-signal', { mode: 'equalizer', against: 'tone-eq.wav', band: 60, controlBand: 440, minRatio: 1.5, fixtures: FIX }],
  'reverse-audio.wav': ['audio-signal', { mode: 'reverse', against: 'sweep.wav', fixtures: FIX }],
  'audio-mixer.wav': ['audio-signal', { mode: 'mixer', against: 'tone-a.wav', other: 'tone-b.wav', fixtures: FIX }],
  'change-audio-volume.wav': ['audio-signal', { mode: 'volume', against: 'tone-a.wav', factor: 0.5, tolerance: 0.06, fixtures: FIX }],
  'volume-mp3.wav': ['audio-signal', { mode: 'volume', against: 'tone-a.wav', factor: 0.5, tolerance: 0.1, fixtures: FIX }],
  // The authoritative gain check for MP3 input: compare 50% against a 100% run of
  // the same file, which cancels the lossy decode and the resample.
  'volume-mp3-unity.wav': ['audio-signal', { mode: 'gain-ratio', half: 'volume-mp3.wav', factor: 0.5, tolerance: 0.02 }],
  'audio-joiner.wav': [
    'audio-signal',
    {
      mode: 'joiner',
      duration: 3.5,
      windows: [
        { from: 0, to: 0.9, against: 'tone-a.wav' },
        { from: 2.2, to: 3.2, against: 'tone-b.wav' },
      ],
      fixtures: FIX,
    },
  ],
  'gif-speed.gif': ['gif-delays', { against: 'animated.gif', factor: 2, fixtures: FIX }],
}

const results = {}
for (const [file, [kind, expected]] of Object.entries(expectations)) {
  const full = path.join(out, file)
  if (!fs.existsSync(full)) {
    results[file] = { pass: false, skipped: true, reason: 'download not produced' }
    continue
  }
  results[file] = { kind, expected, ...(await validateDownload(kind, full, expected)) }
}

// Evidence for the input side: without this, "output has no EXIF" proves nothing
// about whether the tool actually stripped anything.
const inputs = {}
{
  const exifFile = path.join(FIX, 'exif-gps.jpg')
  let gps = null
  try {
    const exifr = (await import('exifr')).default
    gps = await exifr.gps(exifFile)
  } catch {
    gps = null
  }
  inputs['exif-gps.jpg'] = { bytes: fs.statSync(exifFile).size, hasExif: hasExif(exifFile), gps }
  const png = readPng(path.join(FIX, 'color-blocks.png'))
  inputs['color-blocks.png'] = {
    width: png.width,
    height: png.height,
    quadrants: {
      topLeft: meanColor(png, 0, 0, 300, 200),
      topRight: meanColor(png, 300, 0, 300, 200),
      bottomLeft: meanColor(png, 0, 200, 300, 200),
      bottomRight: meanColor(png, 300, 200, 300, 200),
    },
  }
  inputs['animated.gif'] = { ...gifFrameDelays(path.join(FIX, 'animated.gif')) }
  try {
    const mm = await import('music-metadata')
    for (const f of ['tone-a.wav', 'tone-b.wav', 'tone-eq.wav', 'sweep.wav', 'tone-a.mp3']) {
      const meta = await mm.parseFile(path.join(FIX, f))
      inputs[f] = {
        container: meta.format.container,
        codec: meta.format.codec,
        sampleRate: meta.format.sampleRate,
        channels: meta.format.numberOfChannels,
        duration: Number((meta.format.duration || 0).toFixed(3)),
      }
    }
  } catch (error) {
    inputs.audio = { error: String(error.message || error) }
  }
}

fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), outDir: out, fixtures: FIX, inputs, results }, null, 2))
const ok = Object.values(results).filter((r) => r.pass).length
console.log(`validation: ${ok}/${Object.keys(results).length} produced outputs pass`)
for (const [name, r] of Object.entries(results)) {
  if (!r.pass) console.log(` - ${name}: ${r.reason || r.checks?.filter((c) => !c.pass).map((c) => c.name + '=' + c.detail).join('; ')}`)
}
console.log('report:', reportPath)
