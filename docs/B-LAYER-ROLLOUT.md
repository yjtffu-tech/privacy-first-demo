# B-layer release plan

Generated 2026-12-03 by `scripts/gen-b-layer-plan.mjs`.

**No tools are waiting.** All 119 registry entries are in the A layer and indexable.

## History

- 2026-12-03 — the site launched with 38 indexable tools and 81 held back with `noindex`.
- 2026-12-17 and 2027-01-07 were the proposed waves for the remaining 81 (37 image and document, then 44 text, JSON, crypto, web and date).
- 2026-12-03 — the whole backlog went out in one step: English copy throughout, features, use cases and an FAQ on every page, every page prerendering cleanly. The planned waves were dropped as unnecessary.

To hold a page back again, remove its slug from `A_LAYER_MIGRATED_SLUGS` in `lib/launch-layer.ts` and rebuild; `guard.mjs` then expects it to be `noindex`.
