# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Institutional website for the Digilopes office: standard info pages (home, about, services, contact, etc.) plus a minimal admin area for editing content.

## Constraints

- Hosting: Cloudflare **free tier** only (Workers / static assets). Do not add paid products (e.g. Workers Paid features, Images paid tiers, Queues) without asking.
- Storage: **R2** for content data and uploaded media. No external DB.
- Keep it simple: few dependencies, no client-side framework unless a page actually needs interactivity.
- Git commits use Conventional Commits: `<type>[optional scope]: <description>`. Only `fix` commits have a body, explaining the problem.
- Functional programming style. Organize files by functionality; prioritize readability and avoid redundancy.

## Design

Figma: https://www.figma.com/design/gb6OcM4dqsLKIjWTCwyeXN/Digilopes?node-id=0-1. PNG exports in `docs/design/` (see its README). Public styles live in `src/styles/global.css`, admin styles in `src/styles/admin.css`; no `<style>` blocks in components.

## Decisions

Details and rationale in `DECISIONS.md`.

- Astro + `@astrojs/cloudflare`, deployed with Wrangler (D1)
- Cloudflare free tier only; content and media in R2 (D2)
- R2-backed pages render on demand with `Astro.cache`; admin saves invalidate by tag (D3)
- Admin protected by Cloudflare Access, with the Access token verified in middleware; no app login code (D4)

## Commands

- `npm run dev`: regenerate binding types, start dev server (workerd runtime, local R2 simulation in `.wrangler/`)
- `npm run build`: regenerate binding types, build to `dist/`
- `npm run preview`: serve the built Worker locally (`/admin` answers 403 without an Access token; use `npm run dev` for the admin)
- `npm run deploy`: build and `wrangler deploy`
- For agent use, run the dev server in background: `npx astro dev --background`; manage with `npx astro dev stop|status|logs`. Run `npx wrangler types` first if bindings changed.
- No test or lint setup yet.

## Known issues

- `npm audit` reports 5 moderate vulnerabilities from `css-what` (via `svgo` → `css-select` inside `astro`). Accepted: only offered fix is downgrading to Astro 5. Do not run `npm audit fix --force`; recheck on Astro upgrades.

## Agent skills

### Issue tracker

Local markdown under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical labels, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `DECISIONS.md` at the repo root (no `docs/adr/`). See `docs/agents/domain.md`.
