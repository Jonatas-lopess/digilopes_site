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

## Decisions

Details and rationale in `DECISIONS.md`. Not yet scaffolded.

- Astro + `@astrojs/cloudflare`, deployed with Wrangler (D1)
- Cloudflare free tier only; content and media in R2 (D2)
- R2-backed pages render on demand with `Astro.cache`; admin saves invalidate by tag (D3)
- Admin protected by Cloudflare Access; no app login code (D4)

## Commands

None yet. After scaffolding, list dev/build/preview/deploy commands here (e.g. `astro dev`, `astro build`, `wrangler deploy`).

## Agent skills

### Issue tracker

Local markdown under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical labels, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `DECISIONS.md` at the repo root (no `docs/adr/`). See `docs/agents/domain.md`.
