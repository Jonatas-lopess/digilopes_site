# Design

Source of truth: Figma file "Digilopes"
https://www.figma.com/design/gb6OcM4dqsLKIjWTCwyeXN/Digilopes?node-id=0-1

Exported references in this folder (PNG snapshots of Figma frames):

- `hero/Desktop 1440.png`: homepage hero, 1440px wide
- `hero/Mobile 390.png`: homepage hero, 390px wide
- `about/`, `questions/`, `contact/`: the Sobre, Dúvidas and Contato sections, each with `Desktop 1440.png` and `Mobile 390.png`
- `services/`: the `/servicos` page, with `Desktop 1440.png` and `Mobile 390.png`

Figma nodes (desktop / mobile): Hero `7:2` / `7:9`, Sobre `15:90` / `15:103`, Dúvidas `15:94` / `15:107`, Contato `15:98` / `15:111`. The section frames hold only the section (no header or footer); all of them are sections of the single-page homepage.

Serviços is its own page, `/servicos` (full frames, header without nav): desktop `29:96`, mobile `29:127`; expanded accordion variants IRPF `29:214`, MEI `29:251`, DASN-SIMEI `29:288`, Empresa `29:325`. Its prototype interactions were not read (MCP call limit).

Contato was built from its PNG, not from Figma (MCP call limit). Still to confirm against Figma: card radius, border and fills, and whether the hours row uses Legenda 13/18 (repo token `--tipo-legenda` is 12/16).

Design tokens are Figma variables under `Digilopes/Cor/*` and `Digilopes/Tipo/*`, mirrored as CSS custom properties in `src/styles/global.css`. Icons in `public/icons/` and the hero photo in `src/assets/images/` are exported from Figma.

When a PNG and the Figma file disagree, Figma wins; Warn and wait for a decision.
