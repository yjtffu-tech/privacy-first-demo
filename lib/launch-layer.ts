/**
 * Launch scope. Every tool page in the registry is indexable as of 2026-12-03
 * and appears in the sitemap; the lists are kept so a page can be pulled back
 * out of the index by moving one slug.
 *
 * Held at the registry level rather than here: ffmpeg, Office conversion and
 * pdf-to-html have no page at all.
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

  // ── Released 2026-12-03 ─────────────────────────────────────────────────
  // The remaining 81 tools were online but noindex because they arrived in
  // bulk with short copy. Their copy is English and factual, every page has
  // features, use cases and an FAQ, and each page renders on its own. They
  // move in one step rather than in the two planned waves.
  //
  // What is still missing on 60 of them: a longDescription under ~200 chars.
  // Nothing here has authored howTo steps, so no HowTo JSON-LD is emitted for
  // these pages.
  //
  // Image tools (20)
  'image-resizer',
  'jpg-to-png',
  'jpg-to-webp',
  'png-to-jpg',
  'png-to-webp',
  'webp-to-png',
  'webp-to-jpg',
  'bmp-to-png',
  'bmp-to-jpg',
  'bmp-to-webp',
  'gif-to-png',
  'gif-to-jpg',
  'gif-to-webp',
  'svg-to-png',
  'svg-to-jpg',
  'svg-to-webp',
  'ico-to-png',
  'image-metadata',
  'image-to-base64',
  'base64-to-image',

  // Document tools (17)
  'pdf-to-png',
  'pdf-to-jpg',
  'pdf-compress',
  'pdf-organize',
  'pdf-unlock',
  'pdf-rotate',
  'pdf-page-numbers',
  'pdf-metadata',
  'pdf-watermark',
  'pdf-delete-pages',
  'pdf-to-text',
  'images-to-pdf',
  'pdf-grayscale',
  'pdf-sign',
  'pdf-header-footer',
  'pdf-flatten',
  'pdf-crop',
  'dxf-to-pdf',

  // Text tools (6)
  'case-converter',
  'text-diff',
  'find-replace',
  'lorem-ipsum',
  'text-to-slug',
  'remove-duplicate-lines',

  // Date and time tools (7)
  'unix-timestamp',
  'time-difference',
  'time-zone-converter',
  'date-format-converter',
  'week-number-calculator',
  'age-calculator',
  'business-days-calculator',

  // JSON tools (16)
  'json-comparison',
  'json-to-csv',
  'csv-to-json',
  'json-to-typescript',
  'json-to-yaml',
  'yaml-to-json',
  'jsonpath-tester',
  'json-to-xml',
  'xml-to-json',
  'json-to-sql',
  'json-validator',
  'json-to-schema',
  'json-viewer',
  'json-minifier',
  'json-unescape',
  'json-sorter',

  // Crypto tools (6)
  'md5-generator',
  'sha-generator',
  'bcrypt-generator',
  'aes-encryption',
  'base64-encoder',
  'jwt-debugger',

  // Web tools (9)
  'sql-formatter',
  'html-formatter',
  'css-formatter',
  'url-encoder',
  'url-parser',
  'user-agent-parser',
  'html-entity-converter',
  'color-converter',
  'css-unit-converter',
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
