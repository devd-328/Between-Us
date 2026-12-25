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
| `text-dim` | `#8D95B5` | Small labels |
| `rose` | `#e08898` | Saved, selected intensity, errors |
| `p1` / `p2` | `#8BAFDF` / `#C0B0E8` | Player 1 / Player 2 |

- `brand-gradient`: `#4A6FA5` to `#7B6BBF` to `#C5B8E8`. Main action buttons.
- `brand-gradient-text`: `#90B8E8` to `#B09FE0` to `#D9CFFF`, with a glow. The logo title.

## Type

- **Geist** (`font-sans`): interface text, mostly small, uppercase and widely spaced.
- **Cormorant Garamond** (`font-serif`, 300 to 500): questions and the card back.
- The base size is 17px. It grows, up to 26px, only on monitors that are both wide and tall. Write sizes that should grow with it as `calc(360rem/17)`, not `360px`.

## Components

- **Card:** 22px corners, on top of two tilted cards. Face down it shows a one-line teaser. The question side shows the category, question and one chilli per intensity level.
- **Heat:** `--heat-1` (blue) to `--heat-5` (coral) in `globals.css`. The card's intensity sets the colour of its edge, label and the glow behind the page.
- **Buttons and filters:** full pills. Outlined by default, gradient for the main action.
- **Back button:** `BackButton.tsx` on every game screen. A round arrow on phones, an arrow with a label on wide screens.
- **Dialog:** `Dialog.tsx`. Never use the browser's `alert` or `confirm`: they show the site address and do not match. Cancel comes first and has the focus, the action is rose.
- **Icons:** Lucide.

## Wide screens

`--page-max` and `--page-x` in `globals.css` set the page width and side space of the landing page, feedback page, menu and footer. The landing headline is sized by height as well as width, so Play stays on the first screen. Test at 1265x585: that is a 1920x1080 laptop at 150% scaling.

From 1024px wide and 521px tall, the `docked` variant in `globals.css` replaces the single phone column. Smaller screens keep the column.

- **Online game:** both players on the left, the card in the middle, the chat on the right. The chat starts open and can be closed.
- **One device:** a player on each side of the card.
- **Menu:** the three games are cards. The half-hidden question is only on phones.
- **Setup and waiting for player 2:** a face-down card on the left takes its colour and one line from the chosen level. The form or the room code is on the right.
- **Browse:** filters on the left, saved cards on the right.

## Motion

- Cards are dealt from below. On reveal the card shakes and lights up for 0.65s, then turns in 0.7s.
- The hidden side is also set to `visibility: hidden`, because Safari's engine showed it early.
- Background: 90 slow stars that drift towards the mouse, drawn 30 times a second to save battery.
- With reduced motion on, cards flip at once and do not slide, and the stars stand still.
