# Architecture

## Request path

```
browser ──► Vercel edge ──► static HTML (SSG) + RSC payload
                              │
                              └─ client bundle loads the tool component
                                   └─ file input ──► Web Worker / wasm
                                        └─ result Blob ──► download
```

Every tool page is statically generated. The only dynamic runtime endpoint is `/api/og`, which renders share cards at the edge.

## Layers

| Layer | Location | Responsibility |
|---|---|---|
| Route shell | `app/tools/[category]/[slug]/page.tsx` | metadata, canonical, robots, JSON-LD, static params |
| Tool router | `.../client.tsx` | maps `toolId` to a lazily imported component |
| Tool UI | `components/tools/**` | input, options, preview, download |
| Processing | `lib/workers/**`, wasm | off-main-thread work |
| Registry | `lib/tools-config.ts` | metadata + SEO copy, server only |
| Client index | `lib/tool-index.generated.ts` | card/search fields, generated at build |
| Launch rules | `lib/launch-layer.ts` | which pages may be indexed |

### Why the registry is split

`lib/tools-config.ts` holds ~287 KB of copy (long descriptions, FAQ, use cases, HowTo). Any client component importing it ships all of that to the browser. `scripts/gen-tool-index.mjs` projects the registry down to `id`, `name`, `slug`, `category`, `description`, `keywords`, `icon`, `acceptedFormats`, `maxFileSize` and the first two feature bullets, which is everything a card or a search result needs. The generated file is ~55 KB.

The projection is a build step, not a hand-maintained copy: it imports `tools-config.ts` directly, so the two cannot drift.

`lib/tool-categories.ts` holds the nine category labels for the same reason — the header, footer and search modal all need them.

## Client bundle

- `app/page.tsx` renders `HeroSection` and `CategoryDirectory` on the server, so the LCP text and 36 internal links exist in the initial HTML.
- `HomeClient` and the catalogue page are client components that filter `toolIndex` in memory (119 entries, no network).
- Tool components are split per slug through `scripts/gen-lazy.mjs`; opening one tool does not download the other 118.

## Workers and wasm

`lib/workers/` holds dedicated workers for image and PDF processing. The FFmpeg video tools use a shared engine wrapper (`components/migrated/shared/use-ffmpeg.ts`) that loads `public/ffmpeg-core/ffmpeg-core.{js,wasm}` from this origin, with `classWorkerURL` pointing at the self-hosted module worker.

Blob URLs are used for the worker bootstrap and for in-memory downloads, which is why `worker-src` and `connect-src` allow `blob:` and `media-src` allows it too.

## Security headers

Set in `next.config.mjs`:

- `Content-Security-Policy` (emitted when `CSP_MODE=enforce`): `default-src 'self'`, `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'`, `frame-ancestors 'none'`, `object-src 'none'`.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` with camera, microphone, geolocation, payment, usb and the motion sensors disabled, `X-Frame-Options: DENY`.
- Preview builds add `X-Robots-Tag: noindex` for every path.

## Build gates

`npm run build` runs, in order: ESLint, the three generators (lazy routes, llms, OG allow-list), the tool-index generator, `scripts/gen-licenses.mjs`, `next build`, `scripts/budget.mjs`, `scripts/guard.mjs`.

- `gen-licenses.mjs` walks the installed production tree with `createRequire` and writes `public/dependency-licenses.json`. It replaced `license-checker`, whose `read-package-json → glob@7` chain could not move to a maintained glob (glob 10 dropped the callback API it calls).

- `budget.mjs` fails the build when a page's gzip HTML or JS passes its ceiling.
- `guard.mjs` walks the prerendered output and fails when an A-layer tool page is not indexable, when an indexable page carries `noindex`, or when a generated file is stale.

Anything that must be true at runtime should be asserted here instead of in review.

## SEO surface

- `app/sitemap.ts` — static routes, indexable categories, A-layer tools, alternatives when enabled. `lastmod` comes from `SOURCE_DATE_EPOCH`, then the commit time, then a constant that must be bumped for git-less builds.
- `app/robots.ts` — allows the public site, disallows nothing, and points at the sitemap.
- `scripts/gen-llms.mjs` — publishes `llms.txt` for the same A-layer set.
- JSON-LD — `WebApplication` and `FAQPage` on every tool, `HowTo` only where the tool has authored steps, breadcrumbs on tool and category pages.

`/api/og` renders from a generated allow-list (`lib/og-registry.generated.ts`) instead of trusting the query string, because the card is painted in the site's name.

## Deployment

Vercel, `main` = production, feature branches = preview (noindex). The build uses the same `npm run build` chain, so a failing gate blocks the release rather than degrading it.
