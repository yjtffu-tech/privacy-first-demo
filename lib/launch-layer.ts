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

  // Video tools. These shipped with Chinese title, meta, h1, features, FAQ and
  // HowTo copy while the site declares <html lang="en">, so they were held out
  // of the index on 2026-12-03. The English copy landed the same day and the
  // whole group moves back in one step.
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

/**
 * A category landing page is only worth indexing if enough of the tools it
 * lists can be indexed too. Without this, /tools/video stayed in the sitemap
 * while 14 of its 15 cards pointed at noindex pages, which is a thin page whose
 * outgoing links all tell crawlers to ignore them.
 */
export const MIN_INDEXABLE_TOOLS_PER_CATEGORY = 3

export function countIndexableTools(slugs: readonly string[]): number {
  return slugs.reduce((total, slug) => (isIndexableTool(slug) ? total + 1 : total), 0)
}

export function isIndexableCategory(slugs: readonly string[]): boolean {
  return countIndexableTools(slugs) >= MIN_INDEXABLE_TOOLS_PER_CATEGORY
}
