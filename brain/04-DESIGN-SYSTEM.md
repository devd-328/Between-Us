# Design system

This describes the app as built. The PRD's colours and Jost font are out of date.

**Mood:** a quiet night sky. Deep navy, soft purple and blue, slow-moving stars, one card in focus. Dark theme only.

## Colours

Defined in `src/app/globals.css`. Use the names.

| Name | Value | Use |
|---|---|---|
| `bg-base` | `#0A101E` | Page |
| `bg-panel`, `card-bg` | `#0F1829` | Panels, inputs, cards |
| `bg-elevated` | `#162035` | Raised surfaces |
| `card-border` | `#1e3a5f` | Borders |
| `accent` | `#9B87D4` | Main purple |
| `accent-alt` | `#D4C8F0` | Lavender |
| `accent-blue` | `#6090C8` | Blue |
| `text-main` | `#F4F0FF` | Main text |
| `text-muted` | `#B0B8D0` | Secondary text |
| `text-dim` | `#687090` | Small labels |
| `rose` | `#e08898` | Saved, selected intensity, errors |
| `p1` / `p2` | `#8BAFDF` / `#C0B0E8` | Player 1 / Player 2 |

- `brand-gradient`: `#4A6FA5` to `#7B6BBF` to `#C5B8E8`. Main action buttons.
- `brand-gradient-text`: `#90B8E8` to `#B09FE0` to `#D9CFFF`, with a glow. The logo title.

## Type

- **Geist** (`font-sans`): interface text, mostly small, uppercase and widely spaced.
- **Cormorant Garamond** (`font-serif`, 300 to 500): questions and the card back.
- The base size is 17px.

## Components

- **Card:** 22px corners, 1px border, blurred panel, crosshatch pattern on the back. The question side shows the category, number, question and one chilli per intensity level.
- **Buttons and filters:** full pills. Outlined by default, gradient for the main action.
- **Icons:** Lucide.

## Motion

- Card flip: 0.6s in Browse, 0.7s in Game. The card tilts with the mouse until it is flipped.
- Background: 90 slow stars that drift towards the mouse.
- There is no reduced-motion handling.

## Inconsistencies

- The setup screen title is thin serif purple; every other title is bold sans gradient.
- The Local/Online switch and Player 1's turn use a leftover gold tint (`rgba(201,169,110,…)`).
- `globals.css` also downloads Inter, but the page renders in Geist.
