# zxiee. — design direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Read

A contemporary Roblox developer portfolio harmonized with the owner's sakura-blossom and sage-mint Roblox avatar. Built with soft tonal surface layering instead of wireframe borders or HUD lines: dark plum-charcoal by default, with a full porcelain-cream light mode toggle.

## Palette

### Dark mode (default)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#100C0E` | Deep plum-charcoal page base |
| Surface | `#1A1317` | Soft tonal cards, form, modals |
| Surface-2 | `#231A1F` | Elevated pills, inputs, hover surfaces |
| Bone | `#F7F1ED` | Porcelain primary text (17.35:1 on Ink) |
| Muted | `#C8BCC3` | Secondary text (9.95:1 on Surface) |
| Sakura | `#F49AC1` | Primary accent: focus, active markers, liquid fill |
| Sage | `#8EC59B` | Secondary avatar accent: liquid hover flood, stage tint |

### Light mode (`[data-theme="light"]`)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#FBF7F5` | Warm porcelain page base |
| Surface | `#FFFFFF` | Soft elevated cards, form, modals |
| Surface-2 | `#F3EAE6` | Soft tinted pills, inputs, hover surfaces |
| Bone | `#21151B` | Deep plum primary text (16.61:1 on Ink) |
| Muted | `#56434D` | Secondary text (9.11:1 on Surface) |
| Sakura | `#B8326A` | Accessible berry-sakura accent (5.67:1 on Surface) |
| Sage | `#2B6843` | Accessible moss-sage secondary accent (6.64:1 on Surface) |

## Type

- Display: **Bricolage Grotesque** — expressive, crisp headlines without hollow text strokes.
- Body: **Instrument Sans** — warm, clean companion.
- Metadata: **IBM Plex Mono**, small labels only.

## Layout & Surface Philosophy

- Borderless tonal hierarchy: no HUD corner brackets, no hairline section rules, no boxy outlines. Sections and cards separate via tonal surface shifts (`Ink` -> `Surface` -> `Surface-2`) and soft ambient elevation.
- Hero features the large 3D-tilting Roblox avatar directly on the stage with zero background polyhedron or wireframe clutter.
- Skills combine a lead featured card (`01 Luau Scripting`) with a 2-column editorial grid (`02`–`06`), each showing a circular SVG progress ring, its skill number (`01`–`06`), and its qualitative stage (`Fokus utama`, `Produksi`, `Eksplorasi`, `Sehari-hari`).

## Motion & Liquid UI

- Large interactive 3D avatar with smooth entrance, gentle 3D sway/levitation, grounded floor shadow, and pointer parallax (plus a pausable motion control and full `prefers-reduced-motion` support).
- Liquid `circle-overlay` flood animation applied across all buttons (Hero CTAs, search trigger, theme toggle, motion toggle, filter chips, email copy, form submit, modal controls, back-to-top).

## Constraints

- Keep `js/protection.js`, `js/projects-data.js`, `js/main.js`, and modal behavior intact.
- No remote scripts. Icons use crisp inline SVG and vendored `js/vendor/lucide.min.js`.
- Every image is sized; hero avatar loads eagerly with `fetchpriority="high"` and below-the-fold images lazy-load.
