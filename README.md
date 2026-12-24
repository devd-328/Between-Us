<div align="center">

# Between Us

**Truth or Dare and conversation cards for two, on one phone or far apart.**

[**Play it now**](https://between-us-game-nine.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase_12-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Agora](https://img.shields.io/badge/Agora_RTC-0096FF?style=for-the-badge&logo=agora&logoColor=white)

<img src="docs/home.jpg" alt="Home screen with Truth or Dare, Question Cards and Browse" width="100%" />

<img src="docs/setup.jpg" alt="Game setup with two names and four levels" width="30%" />
<img src="docs/choose.jpg" alt="Choosing between a Truth card and a Dare card" width="30%" />
<img src="docs/truth.jpg" alt="A revealed Truth card" width="30%" />

</div>

## Three ways to play

| | What it is | Levels |
|---|---|---|
| **Truth or Dare** | Pick truth or dare, then reveal your card | Playful, Flirty, Fearless, or Rising, which gets braver as you play |
| **Question Cards** | Take turns answering | Mild, Spicy, Deep, or Random |
| **Browse** | Flip through the questions on your own | Filter by Fun, What If, Deep, Us or Late Night |

Every visit deals the cards in a new order, and a game shows unseen cards first.

## Playing together

- **On one device:** pass the phone back and forth.
- **In an online room:** share an invite link. Cards, turns and scores stay in sync, with chat and voice in the room. The chat is end-to-end encrypted, with a key that is only in the link.
- **Pick up where you left off:** a refresh keeps your game.

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Firestore syncs rooms and chat, Agora carries voice, and Framer Motion handles the movement.

## Run it locally

You need Node.js 20.9 or later, a Firebase project with Firestore, and an Agora project.

```bash
git clone https://github.com/devd-328/Between-Us.git
cd Between-Us
npm install
```

Create `.env.local`:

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

# Deletes rooms unused for 30 days, once a day on Vercel. Set these in Vercel only, never on your computer.
# A service account with only the "Cloud Datastore User" role: client_email and private_key from its key file
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
# Any long random string of letters and numbers
CRON_SECRET=
```

Publish `firestore.rules` to your Firebase project, then start the app:

```bash
npm run dev
```

To try rooms, chat and feedback without touching your Firebase project, use a local database instead (needs Java 21 or later), and open http://localhost:3100:

```bash
npm run dev:emulator
```

Otherwise open http://localhost:3000. The cards ship with the app, so one-device games and Browse do not read from the database.

## Tests

```bash
node --test questions.test.mjs feedback-email.test.mjs chat-file.test.mjs chat-crypto.test.mjs
```

The Firestore rules and the cleanup of old rooms have their own tests, which run in a local emulator and need Java 21 or later:

```bash
npx firebase-tools@15 emulators:exec --only firestore --project demo-between-us "node --test firestore.rules.test.mjs cleanup.test.mjs"
```

## Where things are

| Path | What it holds |
|---|---|
| `src/app/` | Landing page, `/play` and `/feedback` |
| `src/components/Game.tsx` | Game screens and logic |
| `src/components/` | Card, game setup, chat, voice and feedback form |
| `src/lib/deck.json` | Every card. Only add new ones at the end of a list, because rooms store positions |
| `firestore.rules` | What the app may read and write |
| `brain/` | Project notes, decisions and plan |

## What's next

See the [open issues](https://github.com/devd-328/Between-Us/issues).

<div align="center">

Built with ❤️ for GatherPK

</div>
