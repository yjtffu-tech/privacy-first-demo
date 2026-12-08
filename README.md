# Leyunke Tools

Browser-based file utilities. Every tool processes the file in the tab you opened it in — no upload, no account, no queue.

Production: <https://leyunke.com>

---

## What this is

119 tools across 9 groups, built on Next.js and shipped as static HTML plus a small client bundle. The heavy work happens in Web Workers, WebAssembly and Canvas, so the server never sees a file.

| Group | Examples |
|---|---|
| Image | Resize, crop, compress, EXIF removal, format conversion |
| Document | Merge, split, protect, extract images, Word/Excel/Markdown conversion |
| Text | Word count, case conversion, diff, slug, deduplication |
| Date & time | Unix timestamps, time zones, week numbers, duration maths |
| JSON | Format, compare, JSON↔CSV, JSON↔YAML, schema generation |
| Crypto & security | Hashes, AES, bcrypt, JWT, password and UUID generation |
| Web | Barcode, QR, URL parsing, user-agent, CSS units, colour |
| Audio | Trim, join, mix, reverse, equalise, metronome |
| Video | Trim, merge, crop, rotate, resize, overlay, convert, GIF export |

## Stack

| Piece | Version | Notes |
|---|---|---|
| Next.js | 16.4.6 | App Router, Turbopack build. 16.5 is blocked by `@ffmpeg/ffmpeg` (see `patches/`) |
| React | 19.2.9 | |
| TypeScript | 5.9 | `strict` on, no `any` escapes in tool code |
| Tailwind CSS | 4 | Tokens in `app/globals.css`, including the `--brand-*` ramp |
| Radix UI + shadcn/ui | — | Accessible primitives, copied into `components/ui` |
| FFmpeg (wasm) | core 0.12.10 | Self-hosted under `public/ffmpeg-core/`, GPL — see below |

## Getting started

```bash
npm install          # pnpm also works; pnpm-lock.yaml is the source of truth
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

`.env.local` needs `NEXT_PUBLIC_APP_URL` (absolute, https except localhost); `lib/site-config.ts` throws without it.

```bash
npm run build        # lint → generators → next build → budget → guard
npm start
```

`build` is the gate, not just a bundle step:

1. `eslint .` — 0 errors required
2. `scripts/gen-lazy.mjs` — per-tool dynamic import map
3. `scripts/gen-llms.mjs` — `public/llms.txt`, `llms-full.txt`
4. `scripts/gen-og-registry.mjs` — allow-list for `/api/og`
5. `scripts/gen-tool-index.mjs` — client-safe projection of the registry
6. `next build`
7. `scripts/budget.mjs` — per-page gzip budgets (home 250 KB, tool 350 KB, video 500 KB)
8. `scripts/guard.mjs` — asserts that every A-layer page is indexable and that no page leaks a `noindex` into an indexable route

## How a tool is put together

```
lib/tools-config.ts        metadata + SEO copy (server only, ~287 KB)
lib/tool-index.generated.ts  card/search fields for the browser (~55 KB)
app/tools/[category]/[slug]/page.tsx   metadata, JSON-LD, server shell
app/tools/[category]/[slug]/client.tsx tool router (client)
components/tools/**        one component per tool
lib/workers/**             Web Workers for image and PDF work
```

`lib/tools-config.ts` carries full SEO copy for 119 tools and must never be imported from a client component. Client code imports `@/lib/tool-index` (generated at build from the registry) and `@/lib/tool-categories` instead. This split is what keeps the registry out of the browser bundle; a regression here adds roughly 67 KB gzip to every page.

To add a tool: add the entry to the registry, create the component, register it in `client.tsx`, then run `npm run build` and check `guard` and `budget`.

## Indexability policy

Every tool page is indexable as of 2026-12-03.

- `lib/launch-layer.ts` lists the slugs that are in the index: `A_LAYER_HOST_SLUGS` (authored here) and `A_LAYER_MIGRATED_SLUGS` (ported and rewritten). 119 tools today, which is the whole registry. A page comes back out of the index by moving its slug out of those lists.
- A category page is only indexable while at least 3 of its tools are (`MIN_INDEXABLE_TOOLS_PER_CATEGORY`), so a category cannot advertise a wall of hidden pages.
- `/alternatives` stays behind `ENABLE_ALTERNATIVES=1` until the comparison copy is fact-checked.
- Preview deployments set `X-Robots-Tag: noindex` and return an empty sitemap.

## Privacy model

- No analytics, no third-party scripts, no fonts from a CDN.
- CSP is same-origin (`'self'`), with `'wasm-unsafe-eval'` for WebAssembly; `connect-src` allows `blob:` only so in-memory downloads work.
- FFmpeg core is served from this origin rather than a CDN. The core is GPL-2.0-or-later: its corresponding source is published at `https://gpl.leyunke.com/ffmpeg-core-0.12.10-corresponding-source.tar.gz` and recorded on `/licenses`.

## Project layout

```
app/            routes, metadata, sitemap, robots, OG endpoint
components/     tool UIs, layout, ui primitives
lib/            registry, launch layer, workers, helpers
scripts/        build-time generators and gates
public/         static assets, self-hosted ffmpeg core, GPL notices
patches/        pnpm patches (see the ffmpeg note below)
vendor/         the xlsx tarball, so a CDN outage cannot break installs
```

## Deployment

Vercel project `privacy-first-demo`. `main` is production; pushing a feature branch produces a preview that is automatically `noindex`. Builds run the same `npm run build` gate, so a regression in lint, budget or guard fails the deploy instead of shipping.

## Licensing

The site code is MIT, inherited from the upstream project by Varun Deva; `LICENSE` is kept intact and the upstream notices remain on `/credits`. Third-party components and their licences are listed on `/licenses` and in `THIRD_PARTY_NOTICES.md`.

The FFmpeg wasm core is GPL-2.0-or-later. Its source archive and the build provenance are documented on `/licenses`; the archive is hosted at `https://gpl.leyunke.com/ffmpeg-core-0.12.10-corresponding-source.tar.gz`, so the licence link does not depend on a third party staying up.

`patches/@ffmpeg__ffmpeg@0.12.15.patch` exists because the published class passes a possibly-undefined `classWorkerURL` into `new URL(…)`, which Turbopack 16.4 tries to resolve at build time and aborts on. The patch passes the URL string straight to `new Worker()`; remove it once upstream fixes the call.
