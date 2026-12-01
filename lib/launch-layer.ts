/**
 * First-launch scope. Only these tools are indexable and listed in the sitemap.
 * B-layer tools stay online with noindex until they are tested and rewritten.
 * ffmpeg / Office conversion / pdf-to-html are deliberately absent.
 */
export const A_LAYER_HOST_SLUGS = [
  'pdf-merge',
  // pdf-compress stays online with noindex until three PDF types are verified.
  'pdf-split',
  'word-counter',
  'json-formatter',
  'excel-to-csv',
  'markdown-to-html',
  'word-to-html',
] as const

export const A_LAYER_MIGRATED_SLUGS = [
  'compress-image-size',
  'image-cropper',
  'exif-remover',
  'qr-code',
  'barcode-generator',
  'password-generator',
  'uuid-generator',
  'protect-pdf',
  'extract-pdf-images',
  'trim-audio',
  'audio-equalizer',
  'reverse-audio',
  'audio-mixer',
  'metronome',
  'change-audio-volume',
  'audio-joiner',
  'gif-speed',
  'trim-video',
  'merge-videos',
  'crop-video',
  'rotate-video',
  'flip-video',
  'resize-video',
  'loop-video',
  'change-video-volume',
  'change-video-speed',
  'add-audio-to-video',
  'add-image-to-video',
  'add-text-to-video',
  'video-converter',
  'video-to-gif',
] as const

export const A_LAYER_SLUGS: ReadonlySet<string> = new Set<string>([
  ...A_LAYER_HOST_SLUGS,
  ...A_LAYER_MIGRATED_SLUGS,
])

export function isIndexableTool(slug: string): boolean {
  return A_LAYER_SLUGS.has(slug)
}
