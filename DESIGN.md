# zxiee. — design direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Read

A working portfolio for a Roblox developer, harmonized with the owner's sakura-blossom and sage-mint Roblox avatar. Quiet, tactile, and built around the work: dark plum-charcoal by default for the 3D WebGL stage, with a full porcelain-cream light mode toggle.

## Palette

### Dark mode (default)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#110D10` | Deep plum-charcoal page base |
| Surface | `#20181D` | Project cards, form, modals |
| Bone | `#F7F1ED` | Porcelain primary text |
| Muted | `#C5B9C0` | Secondary text (10.17:1 on Ink) |
| Sakura | `#F49AC1` | One primary accent: focus, links, liquid fill, 3D key light |
| Sage | `#8EC59B` | Secondary avatar accent: 3D rim light, stage highlights |

### Light mode (`[data-theme="light"]`)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#FAF5F3` | Porcelain cream page base |
| Surface | `#FFFFFF` | Cards, form, modals |
| Bone | `#21151B` | Deep plum primary text (16.35:1 on Ink) |
| Muted | `#59454F` | Secondary text (8.13:1 on Ink) |
| Sakura | `#B8326A` | Accessible berry-sakura accent (5.25:1 on Ink) |
| Sage | `#2B6843` | Accessible moss-sage secondary accent (6.14:1 on Ink) |

## Type

- Display: **Bricolage Grotesque** — expressive, slightly compressed.
- Body: **Instrument Sans** — neutral companion with warm texture.
- Metadata: **IBM Plex Mono**, small sizes only.

## Layout

Asymmetric and varied: split hero with animated avatar over the WebGL stage, wide memory strip, editorial about, one-column capability list with circular numbered skill progress indicators, project grid, split contact.

## Motion & Liquid UI

- Animated Roblox avatar in the hero stage with smooth entrance, subtle float (pausable via explicit motion toggle), and fine-pointer tilt, layered with the WebGL Three.js scene.
- Liquid `circle-overlay` hover/focus fill reserved for primary action buttons (`liquid-btn`) using semantic `<a href>` and `<button>` elements.
- `prefers-reduced-motion: reduce` disables continuous animation and renders a single still WebGL frame.

## Constraints

- Keep the existing protection script, project data, and modal behavior intact.
- No remote scripts. Three.js and Lucide are vendored under `js/vendor/`.
- Every image is sized and compressed; below-the-fold images lazy-load.
- Keyboard access: skip link, visible focus, command palette with Escape, theme toggle, motion pause toggle, real mailto form fallback.
