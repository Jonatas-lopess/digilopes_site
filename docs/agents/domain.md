# Domain Docs

How the engineering skills should consume this repo's domain documentation when exploring the codebase.

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root.
- **`DECISIONS.md`** at the repo root: the project's decision records (`D1`, `D2`, …). Read the entries that touch the area you're about to work in.

If `GLOSSARY.md` doesn't exist, **proceed silently**. Don't flag its absence; don't suggest creating it upfront. The `/domain-modeling` skill (reached via `/grill-with-docs` and `/improve-codebase-architecture`) creates it lazily when terms actually get resolved.

## Recording decisions

This repo does not use `docs/adr/`. When a skill would write an ADR, append a new numbered entry to `DECISIONS.md` instead, following the existing format (`## D<n>. <title>` with **Decision**, **Why**, and optional **Details**), and add a one-line bullet referencing it under `## Decisions` in `CLAUDE.md`.

## File structure

Single-context repo:

```
/
├── GLOSSARY.md
├── DECISIONS.md
└── src/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a test name), use the term as defined in `GLOSSARY.md`. Don't drift to synonyms the glossary explicitly avoids.

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing language the project doesn't use (reconsider) or there's a real gap (note it for `/domain-modeling`).

## Flag decision conflicts

If your output contradicts an entry in `DECISIONS.md`, surface it explicitly rather than silently overriding:

> _Contradicts D3 (ISR-like rendering), but worth reopening because…_
