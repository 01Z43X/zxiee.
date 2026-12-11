# zxiee. — design direction

## Read

A working portfolio for a Roblox developer, not a startup landing page. The site should feel like a studio viewport: quiet, precise, and built around the work. Dark is a deliberate choice because the subject is 3D game development and the hero is a real-time WebGL scene.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#0B0D0C` | Page base |
| Surface | `#151A17` | Project cards, form |
| Bone | `#F2EFE6` | Primary text |
| Muted | `#A7ADA5` | Secondary text |
| Patina | `#63E6BE` | One accent: focus, links, 3D key light |
| Ember | `#FFB27A` | 3D rim light only, never UI text |

Two neutrals plus one accent. No blue-purple gradient, no rainbow, no page-wide glow.

## Type

- Display: **Bricolage Grotesque** — expressive, slightly compressed, reads as a person chose it.
- Body: **Instrument Sans** — neutral companion with a warmer texture than Inter.
- Metadata: **IBM Plex Mono**, small sizes only, never as a headline costume.

## Layout

Asymmetric and varied: split hero, wide memory strip, editorial about, one-column capability list, project grid, split contact. Section rhythm changes instead of repeating centered title + card grid.

## Motion

- One ambient 3D scene in the hero. It reacts to pointer and scroll, pauses off-screen, and renders a single static frame when `prefers-reduced-motion` is set.
- Cards tilt only on fine pointers, only on hover.
- Scroll reveals run once per element.
- No infinite pulsing dots, no bouncing badges, no decorative loops.

## Constraints

- Keep the existing protection script, project data, and modal behavior intact.
- No remote scripts. Three.js and Lucide are vendored under `js/vendor/`.
- Every image is sized and compressed; project images lazy-load below the fold.
- Keyboard access: skip link, visible focus, command palette with Escape, real mailto form fallback.
