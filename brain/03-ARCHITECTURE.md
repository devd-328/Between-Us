# Architecture

## Stack

Installed versions: Next.js 16.5.3 (App Router, React Compiler on), React 19.2.4, TypeScript 5.9.3, Tailwind CSS 4.2.4, Firebase 12.12.1 (Firestore only), Agora RTC React 2.5.1, Framer Motion 12.38.0.

## Files that matter

| File | What it does |
|---|---|
| `src/app/page.tsx` | The whole app: all screens, state and game logic, in one client component |
| `src/app/layout.tsx` | Fonts and page metadata |
| `src/app/globals.css` | Colour tokens and brand styles |
| `src/app/api/token/route.ts` | Makes a 1-hour Agora voice token for a room |
| `src/components/FlipCard.tsx` | The card, used everywhere. Its flip and glow are CSS in `globals.css` |
| `src/components/GameSetup.tsx` | Setup form for both games |
| `src/components/ChatOverlay.tsx` | Chat panel, and the home of the voice buttons |
| `src/components/VoiceControls.tsx` | Joins, leaves and mutes the voice call |
| `src/components/LottieBackground.tsx` | Starfield. It does not use Lottie, despite the name |
| `src/hooks/useChat.ts` | Listens for messages, counts unread, plays the sound |
| `src/lib/questions.ts` | Builds the cards from the deck, picks the next card, shuffle. Tested by `questions.test.mjs` |
| `src/lib/deck.json` | Every question, truth and dare. **Only add texts at the end of a list:** online rooms store positions |
| `src/lib/firebase.ts` | Firestore connection. Uses long polling on Safari and iPhones, where the default connection held back updates |
| `firestore.rules` | What the app may read and write. Its limits (names 40 characters, messages 2000) match `maxLength` on the inputs |
| `firestore.rules.test.mjs` | Tests the rules in a local emulator |
| `parser.js`, `seed.js` | Old import scripts. The app no longer reads questions from Firestore |

Not used by the app: `QuestionCard.tsx`, `DUMMY_QUESTIONS` in `src/lib/questions.ts`, `animate-ui/components/community/flip-card.tsx`, its demo, `animate-ui/components/backgrounds/stars.tsx`, `ui/button.tsx` (only the unused flip card imports it), and `prototype.html`.

## Screens

There is one route, `/`. The `mode` state switches between `splash`, `browse` and `game`. An invite link is `/?room=CODE`, which opens the join form with the code filled in. The browser Back button moves between screens.

## Firestore data

**Special history entries:** `choose` (a player is picking truth or dare) and `end` (the summary is showing) take the place of a card id. They keep both devices on the same screen without new room fields. Once a player leaves a card, its entry becomes `id:player:done` or `id:player:passed`. `readScores` in `questions.ts` works out the score from these, so nothing else stores it.

**Cards** are in `src/lib/deck.json`, not Firestore. Loading them from Firestore cost about 788 reads a visit, and the free plan allows 50,000 a day. The old `questions` collection is still there, unused.

Mild shows levels 1 and 2, Spicy shows 3, Deep shows 4 and 5. Truths and dares have their own levels: 1 Playful, 2 Flirty, 3 Fearless. Rising moves from 1 to 2 after 6 choices and to 3 after 14. `together` dares need both players in one place, so online rooms never show them.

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
| `history` | Card IDs in the order shown. `choose` means a player is picking truth or dare. A room whose history starts with `choose` is Truth or Dare |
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
4. Each device counts the score from the moves it sees in the room. Moves made while a device is offline are not counted.
5. Turns are only enforced in the interface: buttons are disabled when it is not your turn.

## State saved in the browser

`sessionStorage` (one `bu_state2` key) keeps the mode, names, turn, history, scores, saved questions, room code and role through a refresh. It ends when the tab closes. An invite link overrides it.

## Environment variables (names only)

`NEXT_PUBLIC_AGORA_APP_ID`, `AGORA_APP_CERTIFICATE` (server only), and `NEXT_PUBLIC_FIREBASE_` + `API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`, `MEASUREMENT_ID`.

## Run it

`npm run dev`, then open http://localhost:3000.
