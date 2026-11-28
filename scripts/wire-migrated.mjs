/** Wire migrated A-layer tools into the tool client switch. Idempotent. */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const file = path.join(root, 'app/tools/[category]/[slug]/client.tsx')
let src = fs.readFileSync(file, 'utf8')

const slugMap = {
  'compress-image-size': 'CompressImageSizeClient',
  'image-cropper': 'ImageCropperClient',
  'exif-remover': 'ExifRemoverClient',
  'qr-code': 'QrCodeClient',
  'barcode-generator': 'BarcodeGeneratorClient',
  'password-generator': 'PasswordGeneratorClient',
  'uuid-generator': 'UuidGeneratorClient',
  'protect-pdf': 'ProtectPdfClient',
  'extract-pdf-images': 'ExtractPdfImagesClient',
  'trim-audio': 'TrimAudioClient',
  'audio-equalizer': 'AudioEqualizerClient',
  'reverse-audio': 'ReverseAudioClient',
  'audio-mixer': 'AudioMixerClient',
  'metronome': 'MetronomeClient',
  'change-audio-volume': 'ChangeAudioVolumeClient',
  'audio-joiner': 'AudioJoinerClient',
  'gif-speed': 'GifSpeedClient',
}
const clients = Object.values(slugMap)

if (!src.includes('Migrated A-layer tools')) {
  // imports
  const importAnchorRe = /  \/\/ Lazy-loaded per tool: only the active tool chunk is fetched\.\r?\n/
  if (!importAnchorRe.test(src)) throw new Error('import anchor missing')
  src = src.replace(importAnchorRe, (m) => m + clients.map((c) => `  ${c},\n`).join(''))
  // cases (first default in renderSpecialTool)
  const cases = '\n      // ── Migrated A-layer tools ──\n' +
    Object.entries(slugMap).map(([slug, comp]) => `      case '${slug}':\n        return <${comp} />;`).join('\n') + '\n'
  const defRe = /      default:\r?\n        return null;/
  if (!defRe.test(src)) throw new Error('default marker missing')
  src = src.replace(defRe, cases + '      default:\n        return null;')
  fs.writeFileSync(file, src, 'utf8')
  console.log(`wired ${clients.length} migrated tools`)
} else {
  console.log('already wired, skipping')
}
