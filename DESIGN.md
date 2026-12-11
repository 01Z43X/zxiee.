# zxiee. — design direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Read

A calm, contemporary portfolio for a Roblox developer, harmonized with the owner's sakura-blossom Roblox avatar. Soft tonal layers, unified monochrome-plum typography with a single restrained sakura-rose accent, and Apple-inspired Liquid Glass controls.

## Palette

### Dark mode (default)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#0E0B0D` | Page base |
| Surface | `#171215` | Tonal cards, form, modals |
| Surface-2 | `#211A1E` | Secondary pills, inputs |
| Bone | `#F5F0F2` | Unified headings & primary text (17.37:1 on Ink) |
| Muted | `#B9AEB4` | Secondary text (8.62:1 on Surface) |
| Accent | `#E8A6C2` | Single restrained sakura-rose accent: logo dot, active markers, skill rings |

### Light mode (`[data-theme="light"]`)
| Token | Value | Use |
| --- | --- | --- |
| Ink | `#FBF8F9` | Porcelain page base |
| Surface | `#FFFFFF` | Cards, form, modals |
| Surface-2 | `#F2ECEE` | Secondary pills, inputs |
| Bone | `#1B1417` | Unified headings & primary text (17.17:1 on Ink) |
| Muted | `#594A51` | Secondary text (8.32:1 on Surface) |
| Accent | `#9A3B64` | Deep sakura rosewood accent (6.60:1 on Surface) |

## Type

- Display: **Bricolage Grotesque** — unified neutral `--bone` color across headings, no multi-color word clashes.
- Body & UI labels: **Instrument Sans** — clean sentence-case UI across tags, filters, pills, and cards instead of monospace uppercase templates.

## Controls & Overrides (R-37)

- **iPhone-style Liquid Glass buttons (owner direction):** Frosted translucent glass (`backdrop-filter: blur(22px) saturate(180%)`) with specular rim highlights and subtle tactile press compression (`scale(0.965)`), with zero glow or bright flash on press/click.
- **Icons:** Custom minimal Apple-proportioned SVGs only where functionally needed (search, theme, play/pause, close, prev/next, back-to-top); no Lucide thin-stroke `↗` badges on cards or CTAs.

## 3D Avatar

- Large interactive 3D-tilting Roblox avatar on the hero stage with grounded floor shadow and soft atmospheric aura; zero background 3D polyhedron or wireframe lines.

## Constraints

- Keep `js/protection.js`, `js/projects-data.js`, `js/main.js`, and modal behavior intact.
- No remote scripts. Every image is sized; hero avatar loads with `fetchpriority="high"`; below-the-fold images lazy-load.
