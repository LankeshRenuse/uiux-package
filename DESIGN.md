<!-- design-kit:start -->
# DESIGN.md: Vivid Bloom

Saturated with purpose.

Source of truth: `design/tokens.css` (import first). Kit classes: `design/kit/*.css`. Use `var(--token)`, never raw colors.

## Decisions
- Register: product · Theme: both · Color strategy: committed (hue 313)
- Shape: soft · Density: airy · Motion: crisp · Layout signature: oversized-numerals
- Icons: phosphor only

## Colors
| Token | Role | Light | Dark |
|---|---|---|---|
| `--bg` | page background | `oklch(0.98 0.005 313)` | `oklch(0.15 0.01 313)` |
| `--bg-subtle` | section / zebra background | `oklch(0.93 0.04 313)` | `oklch(0.22 0.05 313)` |
| `--surface` | cards, panels, inputs | `oklch(0.99 0.003 313)` | `oklch(0.18 0.01 313)` |
| `--border` | dividers and input borders | `oklch(0.88 0.015 313)` | `oklch(0.3 0.02 313)` |
| `--muted` | captions, placeholders, meta | `oklch(0.52 0.02 313)` | `oklch(0.68 0.02 313)` |
| `--text` | body and heading text | `oklch(0.18 0.015 313)` | `oklch(0.95 0.005 313)` |
| `--text-subtle` | secondary text | `oklch(0.42 0.02 313)` | `oklch(0.75 0.015 313)` |
| `--accent` | primary actions, links, focus | `oklch(0.5 0.2 313)` | `oklch(0.72 0.18 313)` |
| `--accent-hover` | hover state of accent | `oklch(0.44 0.2 313)` | `oklch(0.78 0.18 313)` |
| `--accent-subtle` | selected rows, tints, badges | `oklch(0.9 0.08 313)` | `oklch(0.3 0.09 313)` |
| `--accent-text` | text on accent backgrounds | `oklch(0.98 0.005 313)` | `oklch(0.15 0.01 313)` |

All text pairs are at least 4.5:1 in light and dark.

## Typography
- Headings: Spectral (`var(--font-heading)`) · Body: Public Sans (`var(--font-body)`)
- Scale: `--text-xs` 0.75rem to `--text-5xl` 3rem. Body line length 65-75ch.

## Spacing, radius, motion
- Spacing: `--space-1` 0.75rem to `--space-10` 7.50rem
- Radius: sm 8px · md 12px · lg 20px
- Motion: fast 100ms · base 150ms · ease `cubic-bezier(0.4,0,0.2,1)`

## Signature
Key stats rendered at 10–14rem with label text tucked beneath at caption size.
<!-- design-kit:end -->