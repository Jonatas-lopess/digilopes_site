# Decisions

## D1. Framework: Astro on Cloudflare Workers

**Decision:** Astro with the `@astrojs/cloudflare` adapter, deployed with Wrangler.

**Why:** Content-focused site; Astro prerenders by default and lets individual routes opt into on-demand rendering, so static info pages and the admin/API live in one project. Next.js on Cloudflare needs an extra adapter layer (OpenNext or vinext) and risks the free-tier Worker size limit. Plain HTML would still need a separate Worker for the admin.

**Details:**
- Bindings (R2 bucket, secrets) are declared in `wrangler.jsonc` and read via `import { env } from 'cloudflare:workers'` (Astro 6 style, not `Astro.locals.runtime.env`).

## D2. Hosting and storage: Cloudflare free tier + R2

**Decision:** Only Cloudflare free-tier products. Content data and uploaded media are stored in R2; no external database.

**Why:** Small institutional site; keep running cost at zero and the moving parts few.

## D3. Rendering model: ISR-like via Astro route caching

**Decision:**
- Pages with no R2-backed content (layout-only, 404, etc.) stay prerendered.
- Pages whose content lives in R2 use `export const prerender = false`, read from R2, and call `Astro.cache.set({ maxAge, swr, tags })`. Cache provider is `cacheCloudflare()` from `@astrojs/cloudflare/cache` (needs adapter v14+), set in `astro.config.mjs`.
- When the admin saves content to R2, the same endpoint calls `context.cache.invalidate({ tags })`. Tag names must match between page and save endpoint (one tag per page slug).

**Why:** Fully static pages would need a rebuild/deploy for every content edit. Route caching gives static-like performance with edits going live immediately. Astro's built-in `isr` option exists only on the Vercel adapter.

**To verify at setup:** tag-based purge on the free plan. Fallback: path-based invalidation (`context.cache.invalidate({ path })`).

## D4. Admin auth: Cloudflare Access

**Decision:** `/admin*` and `/api/admin*` are protected by Cloudflare Access (Zero Trust free tier), configured in the Cloudflare dashboard. No app-level login code.

**Why:** No passwords, sessions or auth code to maintain; free for up to 50 users.
