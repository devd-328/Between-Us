# Architecture

## Stack

Installed versions: Next.js 16.5.3 (App Router, React Compiler on), React 19.2.4, TypeScript 5.9.3, Tailwind CSS 4.2.4, Firebase 12.12.1 (Firestore only), Agora RTC React 2.5.1, Framer Motion 12.38.0.

## Files that matter

| File | What it does |
|---|---|
| `src/app/page.tsx` | Landing page |
| `src/app/truth-or-dare-online`, `long-distance-relationship-games`, `long-distance-relationship-questions`, `ice-breaker-games-for-two` | Guide pages for people who search on Google |
| `src/components/GuidePage.tsx` | The layout of the guide pages. Its card lists read their text from the deck |
| `src/lib/site.ts` | The site address and the list of guide pages, used by the footer and the sitemap |
| `src/app/sitemap.ts`, `src/app/robots.ts` | What search engines read first |
| `src/app/play/page.tsx` | Shows the game |
| `src/app/feedback/page.tsx` | Feedback form, portfolio and contact links |
| `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` | Privacy policy and terms of service. **Change the policy whenever the app starts to save or send something new** |
| `src/components/LegalPage.tsx` | The layout of both, and their "last updated" date |
| `src/components/Game.tsx` | The whole game: all screens, state and game logic, in one client component |
| `src/components/TryCard.tsx` | The card visitors can flip on the landing page and the guide pages |
| `src/components/FeedbackForm.tsx` | Saves feedback to Firestore and emails it. Shows an error only when both fail |
| `src/app/api/feedback/route.ts` | Emails feedback through Gmail. Takes 5 messages per visitor every 10 minutes, on each server instance |
| `src/lib/feedbackEmail.ts` | The design of that email, and the ready-written reply its button opens. Tested by `feedback-email.test.mjs` |
| `src/lib/chatCrypto.ts` | Makes the secret in the invite link, works out the room code from it, and locks and unlocks chat messages. Tested by `chat-crypto.test.mjs` |
| `src/lib/chatFile.ts` | Writes the chat as a text file, then opens the share menu on phones or downloads it. Tested by `chat-file.test.mjs` |
| `src/lib/keptGame.ts` | Keeps the open game on the device for 7 days after it was last open. Tested by `kept-game.test.mjs` |
| `src/lib/install.ts` | Knows whether the phone can install the game: catches Chrome's install event on Android, recognises iPhones and iPads. Loaded on every page by `src/instrumentation-client.ts`, because Chrome sends the event only once. Tested by `install.test.mjs` |
| `src/components/InstallButton.tsx` | The "Install app" button on the landing page. Shows nothing where the game cannot be installed |
| `src/hooks/useWakeLock.ts` | Keeps the screen on during a game |
| `src/lib/contact.ts` | The owner's public contact links |
| `src/app/layout.tsx` | Fonts and page metadata, with the site address used in link previews |
| `src/app/icon.svg`, `apple-icon.png`, `opengraph-image.jpg`, `manifest.ts`, and `public/icon-*.png` | App icon, link preview picture and home screen details. The PNGs are made from `icon.svg` |
| `src/app/globals.css` | Colour tokens and brand styles |
| `src/app/api/token/route.ts` | Counts the call in `limits`, then makes an Agora voice token that ends the call after 15 minutes |
| `src/lib/limits.ts` | How long a call can last. The number of games and calls is in `firestore.rules` |
| `src/components/FlipCard.tsx` | The card, used everywhere. Its flip and glow are CSS in `globals.css` |
| `src/components/GameSetup.tsx` | Setup form for both games |
| `src/components/Dialog.tsx` | Every question or notice that stops the player. Built on the browser's own `<dialog>` element |
| `src/components/ChatOverlay.tsx` | Chat panel, and the home of the voice buttons |
| `src/components/VoiceControls.tsx` | The call button. Loads `VoiceCall.tsx` on the first tap |
| `src/components/VoiceCall.tsx` | The call itself: microphone, mute, hang up. The only file that may import Agora, because it is large. Player 1 always joins as user 1 and player 2 as user 2, so joining from a second tab ends the call in the first |
| `src/components/VisitorStats.tsx` | Vercel Analytics, on every page. Loaded by `layout.tsx` |
| `src/lib/pageUrl.ts` | Cuts the room code and the chat key off a page address before it goes to the visitor statistics. Tested by `page-url.test.mjs` |
| `src/components/LottieBackground.tsx` | Starfield. It does not use Lottie, despite the name |
| `src/hooks/useChat.ts` | Listens for messages, counts unread, shows the preview, plays the sound |
| `src/lib/questions.ts` | Builds the cards from the deck, picks the next card, shuffle. Tested by `questions.test.mjs` |
| `src/lib/deck.json` | Every question, truth and dare. **Only add texts at the end of a list:** online rooms store positions |
| `src/lib/firebase.ts` | Firestore connection. Uses long polling on Safari and iPhones, where the default connection held back updates |
| `firestore.rules` | What the app may read and write. Its limits (names 40 characters, messages 2000) match `maxLength` on the inputs |
| `firestore.rules.test.mjs` | Tests the rules in a local emulator |
| `parser.js`, `seed.js` | Old import scripts. The app no longer reads questions from Firestore |

## Screens

The routes are `/` (landing), `/play` (the game), `/feedback`, `/privacy`, `/terms` and the four guide pages. In `/play`, the `mode` state switches between `splash`, `browse` and `game`. An invite link is `/play?room=CODE#SECRET`, which opens the join form with the link filled in. A room can only be joined with the whole link. Older links, `/?room=CODE`, are redirected in `next.config.ts`. The browser Back button moves between screens, and closes the chat first when it covers the card.

On screens at least 1024px wide the chat sits beside the card. Below that it covers the card and shows the question at the top.

## Firestore data

**Special history entries:** `choose` (a player is picking truth or dare) and `end` (the summary is showing) take the place of a card id. They keep both devices on the same screen without new room fields. Once a player leaves a card, its entry becomes `id:player:done` or `id:player:passed`. `readScores` in `questions.ts` works out the score from these, so nothing else stores it.

**Cards** are in `src/lib/deck.json`, not Firestore. Loading them from Firestore cost one read per card on every visit, and the free plan allows 50,000 a day. The old `questions` collection is still there, unused.

Mild shows levels 1 and 2, Spicy shows 3, Deep shows 4 and 5. Truths and dares have their own levels: 1 Playful, 2 Flirty, 3 Fearless. Rising moves from 1 to 2 after 6 choices and to 3 after 14. `together` dares need both players in one place, so online rooms never show them.

| Stored category | Shown as | Intensity |
|---|---|---|
| `icebreakers` | FUN | 1 |
| `funny` | FUN | 2 |
| `hypothetical` | WHAT IF | 3 |
| `deep` | DEEP | 4 |
| `relationship` | US | 5 |
| `late-night` | LATE NIGHT | 5 |

**`rooms/{CODE}`**: the code is 5 letters and numbers, worked out from the secret in the invite link.

| Field | Meaning |
|---|---|
| `p1`, `p2` | Player names. `p2` is empty until someone joins |
| `history` | Card IDs in the order shown. `choose` means a player is picking truth or dare. A room whose history starts with `choose` is Truth or Dare |
| `histPos` | Position in `history` |
| `flipped` | Whether the card shows its question |
| `player` | Whose turn it is, 1 or 2 |
| `intensityPref` | 1, 2, 3 or `"random"` |
| `v1`, `v2` | Whether each player is in the voice call |

**`rooms/{CODE}/messages/{id}`**: `text` (encrypted), `senderName`, `timestamp`.

**`feedback/{id}`**: `kind` (`idea`, `problem` or `praise`), `message`, `contact`, `timestamp`. Anyone can add one. Nobody can read them through the app: the owner reads them in the Firebase console.

**`limits/games-YEAR-MONTH-DAY`** and **`limits/calls-YEAR-MONTH`** (UTC, no leading zeros): `count`, and for games `room`, the last room counted. The rules allow 250 new online games a day and 660 call joins a month, one for each player. A room is only created in the same batch that counts it. Nobody can read these through the app. To change a limit, edit the number in `firestore.rules` and publish it. Longer calls also need a lower number: joins x minutes must stay under Agora's 10,000.

Nothing is deleted automatically. Players can delete a chat, and the owner deletes rooms and feedback in the Firebase console.

## How online play works

1. The host creates the room document. The guest joins by writing `p2`.
2. Both devices listen to the room with `onSnapshot`. The game starts when both names exist.
3. Flip, next, skip and previous write to the room, and both screens update from it.
4. Each device counts the score from the moves it sees in the room. Moves made while a device is offline are not counted.
5. Turns are only enforced in the interface: buttons are disabled when it is not your turn.

## Chat encryption

The host's browser makes a random 128-bit secret. It is only in the invite link, after the `#`, which browsers do not send to servers, and in the browser of each player, see below. SHA-256 turns it into the room code and, separately, the AES-GCM key. Each message is locked together with its id and sender name, so it cannot be copied to another place or name. Messages that do not open are left out of the chat. The app never sends plain text, and the rules refuse most of it.

Not encrypted: names, the game, message times and lengths, and voice calls. Encryption needs `https` or `localhost`, so online rooms do not open on a phone through a plain `http` address on the local network.

## State saved in the browser

`sessionStorage` (one `bu_state2` key) keeps the mode, names, turn, history, room code, room secret and role through a refresh. `bu_seen_CODE` keeps how many chat messages were read. Both end when the tab closes.

`localStorage` keeps the same state under `bu_game`, so a new tab can offer "Continue your game". It is removed when the player leaves the game, and ignored and removed 7 days after it was last open. `bu_saved` keeps saved cards until the player removes them. An invite link overrides the open game, but does not remove it until the player joins.

Two libraries store things of their own that stay after the tab closes: Agora a random `websdk_ng_install_id` in `localStorage`, once a player taps the call button, and Firebase a `firebase-heartbeat-database` in IndexedDB. The app sets no cookies.

## Environment variables (names only)

`NEXT_PUBLIC_AGORA_APP_ID`, `AGORA_APP_CERTIFICATE` (server only), `GMAIL_USER`, `GMAIL_PASS` and `CONTACT_EMAIL` (feedback emails, server only, `CONTACT_EMAIL` is optional), and `NEXT_PUBLIC_FIREBASE_` + `API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`, `MEASUREMENT_ID`.

## Run it

`npm run dev`, then open http://localhost:3000. To test rooms, chat or feedback without touching the live database, use `npm run dev:emulator` and open http://localhost:3100.
