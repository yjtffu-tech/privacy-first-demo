# B-layer release plan

Generated 2026-12-03 by `scripts/gen-b-layer-plan.mjs` from `lib/tools-config.ts` and `lib/launch-layer.ts`.

**81 tools are online but not indexable.** 38 of 119 tools are in the A layer.

## How the plan works

A tool moves when three things are true: the copy is English and factual, the flow has been walked through with a real file, and the page carries no claim the tool cannot back up. Every tool that already carried authored steps is in the A layer as of 2026-12-03, so the first wave here is chosen by search demand instead.

A category page becomes indexable on its own once 3 of its tools are in the A layer (`MIN_INDEXABLE_TOOLS_PER_CATEGORY`); nothing else has to be done for it.

## Waves

| Wave | Date | Scope | Tools |
|---|---|---|---|
| W1 | 2026-12-17 | Image and document tools | 37 |
| W2 | 2027-01-07 | Text, JSON, crypto, web and date tools | 44 |

## W1 — Image and document tools (2026-12-17, 37 tools)

Highest search volume of what is left, and these flows share code with tools already released.

| Tool | Group | Authored steps | Page |
|---|---|---|---|
| Image Resizer | Image Tools | no | `/tools/image/image-resizer` |
| JPG to PNG | Image Tools | no | `/tools/image/jpg-to-png` |
| JPG to WebP | Image Tools | no | `/tools/image/jpg-to-webp` |
| PNG to JPG | Image Tools | no | `/tools/image/png-to-jpg` |
| PNG to WebP | Image Tools | no | `/tools/image/png-to-webp` |
| WebP to PNG | Image Tools | no | `/tools/image/webp-to-png` |
| WebP to JPG | Image Tools | no | `/tools/image/webp-to-jpg` |
| BMP to PNG | Image Tools | no | `/tools/image/bmp-to-png` |
| GIF to PNG | Image Tools | no | `/tools/image/gif-to-png` |
| GIF to JPG | Image Tools | no | `/tools/image/gif-to-jpg` |
| GIF to WebP | Image Tools | no | `/tools/image/gif-to-webp` |
| BMP to JPG | Image Tools | no | `/tools/image/bmp-to-jpg` |
| BMP to WebP | Image Tools | no | `/tools/image/bmp-to-webp` |
| SVG to PNG | Image Tools | no | `/tools/image/svg-to-png` |
| SVG to JPG | Image Tools | no | `/tools/image/svg-to-jpg` |
| SVG to WebP | Image Tools | no | `/tools/image/svg-to-webp` |
| ICO to PNG | Image Tools | no | `/tools/image/ico-to-png` |
| Image Metadata Viewer | Image Tools | no | `/tools/image/image-metadata` |
| Image to Base64 | Image Tools | no | `/tools/image/image-to-base64` |
| Base64 to Image | Image Tools | no | `/tools/image/base64-to-image` |
| PDF to PNG | Document Tools | no | `/tools/pdf/pdf-to-png` |
| PDF to JPG | Document Tools | no | `/tools/pdf/pdf-to-jpg` |
| PDF Compressor | Document Tools | no | `/tools/pdf/pdf-compress` |
| Organize PDF | Document Tools | no | `/tools/pdf/pdf-organize` |
| Unlock PDF | Document Tools | no | `/tools/pdf/pdf-unlock` |
| Rotate PDF | Document Tools | no | `/tools/pdf/pdf-rotate` |
| Add Page Numbers | Document Tools | no | `/tools/pdf/pdf-page-numbers` |
| Edit PDF Metadata | Document Tools | no | `/tools/pdf/pdf-metadata` |
| Add PDF Watermark | Document Tools | no | `/tools/pdf/pdf-watermark` |
| Delete PDF Pages | Document Tools | no | `/tools/pdf/pdf-delete-pages` |
| PDF to Text | Document Tools | no | `/tools/pdf/pdf-to-text` |
| Images to PDF | Document Tools | no | `/tools/pdf/images-to-pdf` |
| PDF to Grayscale | Document Tools | no | `/tools/pdf/pdf-grayscale` |
| Sign PDF | Document Tools | no | `/tools/pdf/pdf-sign` |
| PDF Header & Footer | Document Tools | no | `/tools/pdf/pdf-header-footer` |
| Flatten PDF | Document Tools | no | `/tools/pdf/pdf-flatten` |
| Crop PDF | Document Tools | no | `/tools/pdf/pdf-crop` |

## W2 — Text, JSON, crypto, web and date tools (2027-01-07, 44 tools)

Cheap to verify: text in, text out, no engine to wait on. Batch them in one release.

| Tool | Group | Authored steps | Page |
|---|---|---|---|
| Case Converter | Text Tools | no | `/tools/text/case-converter` |
| Text Diff/Compare | Text Tools | no | `/tools/text/text-diff` |
| Find & Replace | Text Tools | no | `/tools/text/find-replace` |
| Lorem Ipsum Generator | Text Tools | no | `/tools/text/lorem-ipsum` |
| Text to Slug | Text Tools | no | `/tools/text/text-to-slug` |
| Remove Duplicate Lines | Text Tools | no | `/tools/text/remove-duplicate-lines` |
| Unix Timestamp Converter | Date & Time | no | `/tools/date/unix-timestamp` |
| Time Difference Calculator | Date & Time | no | `/tools/date/time-difference` |
| Time Zone Converter | Date & Time | no | `/tools/date/time-zone-converter` |
| Date Format Converter | Date & Time | no | `/tools/date/date-format-converter` |
| Week Number Calculator | Date & Time | no | `/tools/date/week-number-calculator` |
| Age Calculator | Date & Time | no | `/tools/date/age-calculator` |
| Business Days Calculator | Date & Time | no | `/tools/date/business-days-calculator` |
| JSON Comparison | JSON Tools | no | `/tools/json/json-comparison` |
| JSON to CSV | JSON Tools | no | `/tools/json/json-to-csv` |
| CSV to JSON | JSON Tools | no | `/tools/json/csv-to-json` |
| JSON to TypeScript | JSON Tools | no | `/tools/json/json-to-typescript` |
| JSON to YAML | JSON Tools | no | `/tools/json/json-to-yaml` |
| YAML to JSON | JSON Tools | no | `/tools/json/yaml-to-json` |
| JSONPath Tester | JSON Tools | no | `/tools/json/jsonpath-tester` |
| JSON to XML | JSON Tools | no | `/tools/json/json-to-xml` |
| XML to JSON | JSON Tools | no | `/tools/json/xml-to-json` |
| JSON to SQL | JSON Tools | no | `/tools/json/json-to-sql` |
| JSON Validator & Fixer | JSON Tools | no | `/tools/json/json-validator` |
| JSON to JSON Schema | JSON Tools | no | `/tools/json/json-to-schema` |
| JSON Viewer | JSON Tools | no | `/tools/json/json-viewer` |
| JSON Minifier | JSON Tools | no | `/tools/json/json-minifier` |
| JSON Unescape & Stringify | JSON Tools | no | `/tools/json/json-unescape` |
| JSON Sorter | JSON Tools | no | `/tools/json/json-sorter` |
| MD5 Generator | Crypto & Security | no | `/tools/crypto/md5-generator` |
| SHA Generator | Crypto & Security | no | `/tools/crypto/sha-generator` |
| Bcrypt Generator | Crypto & Security | no | `/tools/crypto/bcrypt-generator` |
| AES Encryption | Crypto & Security | no | `/tools/crypto/aes-encryption` |
| Base64 Encoder/Decoder | Crypto & Security | no | `/tools/crypto/base64-encoder` |
| JWT Debugger | Crypto & Security | no | `/tools/crypto/jwt-debugger` |
| SQL Formatter | Web Tools | no | `/tools/web/sql-formatter` |
| HTML Formatter | Web Tools | no | `/tools/web/html-formatter` |
| CSS Formatter | Web Tools | no | `/tools/web/css-formatter` |
| URL Encoder/Decoder | Web Tools | no | `/tools/web/url-encoder` |
| URL Parser | Web Tools | no | `/tools/web/url-parser` |
| User Agent Parser | Web Tools | no | `/tools/web/user-agent-parser` |
| HTML Entity Converter | Web Tools | no | `/tools/web/html-entity-converter` |
| Color Converter | Web Tools | no | `/tools/web/color-converter` |
| CSS Unit Converter | Web Tools | no | `/tools/web/css-unit-converter` |

## After each wave

1. Move the slugs from the B list into `A_LAYER_MIGRATED_SLUGS` in `lib/launch-layer.ts`.
2. `npm run build` — `guard.mjs` fails if an A-layer page is still `noindex`, and the sitemap count should grow by exactly the number of tools moved.
3. Push to `main`; the deploy runs the same gate.
4. Resubmit `/sitemap.xml` in Search Console and watch the newly indexed count for two weeks before the next wave.
