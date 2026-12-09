# ADR 0008: Esper Terminal Design

## Status

Accepted. Supersedes [ADR 0005](0005-noir-comic-design.md).

## Context

The site owner asked for a redesign after the original Blade Runner film from 1982 and compared three variants: a night city with magenta and cyan neon, the live noir comic design with one magenta neon accent, and this one. He chose this one and rejected the other two. It narrows the film down to its machines: the Esper photo analyser, which zooms into a photograph until it finds the detail that matters, and the Voight-Kampff test. Zooming in until you find the cause is what observability work does, so the metaphor fits the owner's profession.

## Decision

- The whole site is one amber phosphor screen: scanlines over a vignette, and no second hue.
- VT323 for the title, headings, navigation, and HUD text; IBM Plex Mono for body text. Both load through `next/font/google`, so they are self-hosted and need no CSP change.
- Tokens: screen `#0a0600`, body text `#ffd9a0`, amber `#ffb547`, dim amber `#c98a35` for borders and secondary text, panel `#120b02`, and cream `#fff3d6` for the focus ring.
- The hero is a photo-analysis viewport: corner brackets, a faint grid, a crosshair with a target box, and HUD rows with Esper commands ("Track 45 left // stop", "Enhance 224 to 176") and the coordinates of Stuttgart.
- The highlights are Voight-Kampff readouts with a dotted response meter.
- Inversion marks emphasis: the current page, year tags, and hovered links are amber blocks with dark text.

The accessibility measures of ADR 0005 stay unchanged: skip link, `inert` mobile disclosure with focus handling, finite animations removed under `prefers-reduced-motion`, labelled highlights list, and axe checks on every page and on the open mobile menu.

## Consequences

- Amber on the screen reaches about 11:1 and dim amber about 6.9:1, so every text color passes WCAG AA.
- One hue keeps the page calm and readable; hierarchy comes from scale, glow, and inversion.
- The tested visual contract in `e2e/about.spec.ts` becomes a `#0a0600` `main` background, `#ffd9a0` text, IBM Plex Mono body type, and a VT323 headline.

## Guardrails

- Add no second hue. A new state uses inversion, glow, or a dashed rule.
- `aria-hidden` keeps the HUD rows, target box, and meters decorative; content never depends on them.
- The power-on flicker, target lock, and cursor blink run at most four times and stay below three flashes per second.
