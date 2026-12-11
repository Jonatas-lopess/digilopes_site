# Design

Source of truth: Figma file "Digilopes"
https://www.figma.com/design/gb6OcM4dqsLKIjWTCwyeXN/Digilopes?node-id=0-1

Exported references in this folder (PNG snapshots of Figma frames):

- `hero/Desktop 1440.png`: homepage hero, 1440px wide
- `hero/Mobile 390.png`: homepage hero, 390px wide

Figma nodes: `7:2` Hero/Desktop 1440, `7:9` Hero/Mobile 390. Design tokens are Figma variables under `Digilopes/Cor/*` and `Digilopes/Tipo/*`, mirrored as CSS custom properties in `src/styles/global.css`. Icons in `public/icons/` and the hero photo in `src/assets/images/` are exported from Figma.

When a PNG and the Figma file disagree, Figma wins; Warn and wait for a decision.
