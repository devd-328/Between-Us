# Architecture

## Stack

Installed versions: Next.js 16.2.4 (App Router, React Compiler on), React 19.2.4, TypeScript 5.9.3, Tailwind CSS 4.2.4, Firebase 12.12.1 (Firestore only), Agora RTC React 2.5.1, Framer Motion 12.38.0.

## Files that matter

| File | What it does |
|---|---|
| `src/app/page.tsx` | The whole app: all screens, state and game logic, in one client component |
| `src/app/layout.tsx` | Fonts and page metadata |
| `src/app/globals.css` | Colour tokens and brand styles |
| `src/app/api/token/route.ts` | Makes a 1-hour Agora voice token for a room |
| `src/components/QuestionCard.tsx` | Card in Browse Mode; keeps its own flipped state |
| `src/components/FlipCard.tsx` | Card in Game Mode; flipped state comes from the page |
| `src/components/ChatOverlay.tsx` | Chat panel, and the home of the voice buttons |
| `src/components/VoiceControls.tsx` | Joins, leaves and mutes the voice call |
| `src/components/LottieBackground.tsx` | Starfield. It does not use Lottie, despite the name |
| `src/hooks/useChat.ts` | Listens for messages, counts unread, plays the sound |
| `src/lib/firebase.ts` | Firestore connection |
| `firestore.rules` | What the app may read and write. Its limits (names 40 characters, messages 2000) match `maxLength` on the inputs |
| `firestore.rules.test.mjs` | Tests the rules in a local emulator |
| `parser.js`, `seed.js` | `raw_questions.txt` to `parsed_questions.json` to Firestore |

Not used by the app: `DUMMY_QUESTIONS` in `src/lib/questions.ts`, `animate-ui/components/community/flip-card.tsx`, its demo, `animate-ui/components/backgrounds/stars.tsx`, `ui/button.tsx` (only the unused flip card imports it), and `prototype.html`.

## Screens

There is one route, `/`. The `mode` state switches between `splash`, `browse` and `game`. An invite link is `/?room=CODE`, which opens online setup with the code filled in.

## Firestore data

**`questions/{id}`**: `text`, `category`, `intensity` (1 to 5), `mood` (not used by the app). The app loads the whole collection on every visit.

| Stored category | Shown as | Intensity |
|---|---|---|
| `icebreakers` | FUN | 1 |
| `funny` | FUN | 2 |
| `hypothetical` | WHAT IF | 3 |
| `deep` | DEEP | 4 |
| `relationship` | US | 5 |
| `late-night` | LATE NIGHT | 5 |

**`rooms/{CODE}`**: the code is up to 5 letters and numbers.

| Field | Meaning |
|---|---|
| `p1`, `p2` | Player names. `p2` is empty until someone joins |
| `history` | Question IDs in the order shown |
| `histPos` | Position in `history` |
| `flipped` | Whether the card shows its question |
| `player` | Whose turn it is, 1 or 2 |
| `intensityPref` | 1, 2, 3 or `"random"` |
| `v1`, `v2` | Whether each player is in the voice call |

**`rooms/{CODE}/messages/{id}`**: `text`, `senderName`, `timestamp`.

Nothing deletes old rooms or messages.

## How online play works

1. The host creates the room document. The guest joins by writing `p2`.
2. Both devices listen to the room with `onSnapshot`. The game starts when both names exist.
3. Flip, next, skip and previous write to the room, and both screens update from it.
4. Turns are only enforced in the interface: buttons are disabled when it is not your turn.

## State saved in the browser

`sessionStorage` (`bu_*` keys) keeps the mode, names, turn, play mode, history and answered count through a refresh. It does not keep the room code, host or guest role, skipped list, or saved questions.

## Environment variables (names only)

`NEXT_PUBLIC_AGORA_APP_ID`, `AGORA_APP_CERTIFICATE` (server only), and `NEXT_PUBLIC_FIREBASE_` + `API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`, `MEASUREMENT_ID`.

## Run it

`npm run dev`, then open http://localhost:3000.
