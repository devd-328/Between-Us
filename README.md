<div align="center">

# Between Us

### Ask what you never get around to asking

Truth or dare and question cards for two people.<br />
Play on one phone, or each on your own from anywhere. Free, with no sign-up.

[![Play now](https://img.shields.io/badge/▶_Play_now-7B6BBF?style=for-the-badge)](https://between-us-game-nine.vercel.app)
[![Send feedback](https://img.shields.io/badge/Send_feedback-162035?style=for-the-badge)](https://between-us-game-nine.vercel.app/feedback)

<a href="https://between-us-game-nine.vercel.app"><img src="docs/home.jpg" alt="Landing page: the headline, a Play button, and a Truth card that asks what was the first thing you noticed about me" width="100%" /></a>

</div>

## Three ways to play

<img src="docs/menu.jpg" alt="Game menu with three cards: Truth or Dare, Question Cards and Browse" width="100%" />

| Game | How it works | Choose from |
|---|---|---|
| **Truth or Dare** | Pick one, then do it or pass | Playful, Flirty, Fearless, or Rising, which gets braver as you play |
| **Question Cards** | Take turns answering | Mild, Spicy, Deep, or Random |
| **Browse** | Flip through the questions on your own and save the ones you want to ask | Fun, What If, Deep, Us or Late Night |

The cards come in a new order on every visit, and the glow around each card gets warmer as the questions do.

<div align="center">

<img src="docs/setup.jpg" alt="Game setup on a phone, with two names and four levels" width="24%" />
<img src="docs/choose.jpg" alt="Choosing between a Truth card and a Dare card" width="24%" />
<img src="docs/truth.jpg" alt="A revealed Truth card with Pass and Done buttons" width="24%" />
<img src="docs/browse.jpg" alt="Browsing the questions, with category filters and a Save button" width="24%" />

</div>

## Far apart? Play in a room

1. **Make a room.** Enter your name. There is no account to create.
2. **Send the link.** The game starts when the other person joins.
3. **Play together.** You both see the same card, and you can chat or talk while you play.

<img src="docs/online.jpg" alt="An online game on a wide screen: both players' scores on the left, the card in the middle and the chat on the right" width="100%" />

- **Private chat.** Messages are end-to-end encrypted, with a key that is in the invite link and never sent to the server. Names, the game itself and voice calls are not covered.
- **Your chat, your choice.** When the game ends, save the chat as a file or delete it for both of you.
- **Pick up where you left off.** Close the tab and your game waits on your device for a week.

The [privacy policy](https://between-us-game-nine.vercel.app/privacy) says what is stored. Between Us is for ages 16 and over.

## Built with

![Next.js 16](https://img.shields.io/badge/Next.js_16-0F1829?style=flat-square&logo=nextdotjs&logoColor=F4F0FF)
![React 19](https://img.shields.io/badge/React_19-0F1829?style=flat-square&logo=react&logoColor=90B8E8)
![TypeScript 5](https://img.shields.io/badge/TypeScript_5-0F1829?style=flat-square&logo=typescript&logoColor=90B8E8)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-0F1829?style=flat-square&logo=tailwindcss&logoColor=90B8E8)
![Firebase 12](https://img.shields.io/badge/Firebase_12-0F1829?style=flat-square&logo=firebase&logoColor=D4C8F0)
![Agora](https://img.shields.io/badge/Agora_voice-0F1829?style=flat-square&logo=agora&logoColor=D4C8F0)

Firestore keeps rooms and chat in sync, Agora carries voice calls, and Framer Motion handles the movement. The site runs on Vercel.

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/devd-328/Between-Us.git
cd Between-Us
npm install
```

**The quick way** uses a local database, so you do not need a Firebase project. It needs Java 21 or later. Voice calls and feedback emails still need their keys, listed below. Open http://localhost:3100.

```bash
npm run dev:emulator
```

**With your own Firebase and Agora projects,** create `.env.local`, publish `firestore.rules` to your Firebase project, and open http://localhost:3000.

```bash
npm run dev
```

<details>
<summary><b>What goes in <code>.env.local</code></b></summary>

<br />

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

NEXT_PUBLIC_AGORA_APP_ID=
# Server only. Never add NEXT_PUBLIC_ to this one.
AGORA_APP_CERTIFICATE=

# Emails each feedback message. GMAIL_PASS is a Google app password, not the normal one.
GMAIL_USER=
GMAIL_PASS=
# Optional, defaults to GMAIL_USER
CONTACT_EMAIL=
```

</details>

<details>
<summary><b>Run the tests</b></summary>

<br />

```bash
node --test questions.test.mjs kept-game.test.mjs install.test.mjs page-url.test.mjs feedback-email.test.mjs chat-file.test.mjs chat-crypto.test.mjs
```

The database rules have their own tests, which run in a local emulator and need Java 21 or later:

```bash
npx firebase-tools@15 emulators:exec --only firestore --project demo-between-us "node --test firestore.rules.test.mjs"
```

</details>

<details>
<summary><b>Where things are</b></summary>

<br />

| Path | What it holds |
|---|---|
| `src/app/` | The pages: landing, `/play`, `/feedback`, `/privacy` and `/terms` |
| `src/app/api/` | Voice call tokens and feedback emails |
| `src/components/Game.tsx` | Game screens and logic |
| `src/components/` | Card, game setup, chat, voice and feedback form |
| `src/lib/deck.json` | Every card. Only add new ones at the end of a list, because rooms store positions |
| `src/lib/chatCrypto.ts` | Chat encryption |
| `firestore.rules` | What the app may read and write |
| `brain/` | Project notes, decisions and plan |

</details>

## What's next

See the [open issues](https://github.com/devd-328/Between-Us/issues), or [send an idea](https://between-us-game-nine.vercel.app/feedback).

<div align="center">
<br />

Made by [Dev Das](https://devdas.tech)

</div>
