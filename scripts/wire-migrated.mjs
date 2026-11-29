/** Wire migrated tool components into the tool client switch. Idempotent. */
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
  // FFmpeg video tools (GPL core; attribution in THIRD_PARTY_NOTICES.md).
  'trim-video': 'TrimVideoClient',
  'merge-videos': 'MergeVideosClient',
  'crop-video': 'CropVideoClient',
  'rotate-video': 'RotateVideoClient',
  'flip-video': 'FlipVideoClient',
  'resize-video': 'ResizeVideoClient',
  'loop-video': 'LoopVideoClient',
  'change-video-volume': 'ChangeVideoVolumeClient',
  'change-video-speed': 'ChangeVideoSpeedClient',
  'add-audio-to-video': 'AddAudioToVideoClient',
  'add-image-to-video': 'AddImageToVideoClient',
  'add-text-to-video': 'AddTextToVideoClient',
  'video-converter': 'VideoConverterClient',
  'video-to-gif': 'VideoToGifClient',
}

const missingImports = Object.values(slugMap).filter((c) => !new RegExp(`\\b${c}\\b`).test(src))
const missingCases = Object.entries(slugMap).filter(([slug]) => !src.includes(`case '${slug}':`))

if (missingImports.length) {
  const anchor = /\} from '\.\/lazy-tools';/
  if (!anchor.test(src)) throw new Error('lazy-tools import anchor missing')
  src = src.replace(anchor, (m) => missingImports.map((c) => `  ${c},\n`).join('') + m)
}

if (missingCases.length) {
  const cases = '\n      // ── Migrated FFmpeg video tools ──\n' +
    missingCases.map(([slug, comp]) => `      case '${slug}':\n        return <${comp} />;`).join('\n') + '\n'
  const defRe = /      default:\r?\n        return null;/
  if (!defRe.test(src)) throw new Error('default case marker missing')
  src = src.replace(defRe, cases + '      default:\n        return null;')
}

if (missingImports.length || missingCases.length) {
  fs.writeFileSync(file, src, 'utf8')
  console.log(`wired ${missingImports.length} imports, ${missingCases.length} cases`)
} else {
  console.log('all migrated tools already wired')
}
