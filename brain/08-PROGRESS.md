# Progress

## Change log

Newest first.

- **2026-12-25:** Added an "Install app" button to the landing page, for phones only. The site could already be installed from the browser menu, but nothing said so. Browsers on Android that do not send Chrome's install event, such as Firefox, show no button. On iPhones the installed game has its own storage, and invite links open in the browser, so they must be pasted into the app. Tested in Chromium with a simulated event and a simulated iPhone, not on real phones. Not merged.
- **2026-12-25:** Rewrote the README around the current site, with seven new screenshots in `docs/`, taken from a copy of the app on a local database. It now covers saving and deleting the chat, continuing a game, and the privacy and terms pages. The rules tests need an empty emulator: a second run on the same one fails, because the sample card already exists. Merged in pull request 28.
- **2026-12-25:** Looked into echo in voice calls. The owner had both devices in one room, where each microphone hears the other speaker. Echo cancelling and noise reduction were already on, and a normal call plays each voice once. Fixed one real fault: a player who joined from two tabs was in the call twice and heard themselves. Added a headphones tip during calls. Tested with real Agora calls and fake microphones in Chromium, not with real speakers. Merged in pull request 27.
- **2026-12-25:** Built seven phone improvements, see step 17 in the plan. Also fixed two problems found on the way: a host who closed the tab could not get back into their own room, and the voice library reuses a closed microphone, so a second call in the same game would have been silent. The privacy policy says what is now kept on the device. Tested on a local database with separate browsers for each player, in Chromium and Safari's engine, and with one real Agora call using fake microphones. Merged in pull request 26. Not tried on real phones.
- **2026-12-25:** For tests with several players in Safari's engine, start one browser per player. In one shared browser, page loads and moves stall.
- **2026-12-25:** Checked the encrypted chat on the live site with one test room and two browser tabs. Messages arrived both ways, up to the longest one allowed, and the database held only encrypted text. A plain text message was refused, so the new rules are live. "Delete now" cleared the chat for both. The empty test room `VQCRP` is still in the database.
- **2026-12-25:** Removed the 30-day cleanup: its code, schedule, test and variables, and the promise on the end screen and in the privacy policy. It never ran on the live site. Merged in pull request 24.
- **2026-12-25:** The chat is now end-to-end encrypted, with the key only in the invite link. Joining needs the whole link. The privacy policy, terms and README say so. Tested with two players on a local database: long and Urdu messages, a refresh, a chat longer than one batch, saving, deleting, damaged links and messages from an outsider. The new policy text was not read by a lawyer. Merged in pull request 24.
- **2026-12-25:** Replaced all five browser pop-ups with one dialog in the site's style. The two voice errors no longer show developer text to players. Checked in Chromium at 320px, 375px and 1265px wide. Merged in pull request 23.
- **2026-12-25:** Added "Delete now" to the end of an online game. It deletes every message for both players and leaves a note. This needs one new line in `firestore.rules`. New messages still count as unread after a delete. Tested with two players on a local database, also with the old rules, where it shows an error and deletes nothing. Merged in pull request 23.
- **2026-12-25:** Added a Save chat button to the end of an online game, and a line about saved copies to the privacy policy. "Go home" now shares its row, so the screen still fits a small laptop. Tested in one browser on a local database. Merged in pull request 22.
- **2026-12-25:** Built the daily cleanup of rooms unused for 30 days, and updated the privacy policy to say so. Its 4 tests and the 9 rules tests pass on the emulator. Not run on the live database. Merged in pull request 22.
- **2026-12-25:** Added the privacy policy and terms pages, and linked them from the footer, the game setup and the feedback form. The policy was written from the code, and what the browser stores was checked in a room with the database blocked. Not read by a lawyer. Merged in pull request 22.
- **2026-12-25:** `npm run dev:emulator` did not start: npm failed with "Lock compromised" while downloading `firebase-tools`. It also cannot run while another dev server for this project is open. For the tests alone, the downloaded emulator can be started directly: `java -jar ~/.cache/firebase/emulators/cloud-firestore-emulator-*.jar --port 8085 --rules firestore.rules`, with `FIRESTORE_EMULATOR_HOST=127.0.0.1:8085`.
- **2026-12-25:** Fixed old names showing up in a new game, including a partner's name after an online game. Gave all game screens the same back button. Checked with the database blocked.
- **2026-12-25:** Gave the setup and waiting screens a desktop layout, so the start button is no longer cut off on a laptop. The one-device hint now says "Share one screen and take turns." Phone and tablet layouts did not change. Checked with the database blocked, so no real room was created.
- **2026-12-25:** Widened the landing page, feedback page, menu and footer, and resized the landing headline so Play is on the first screen. Checked from 320px to 3440px wide, and in Chromium, Firefox and Safari engines. The site now scales up on big monitors. Game phone screens measured the same as before. No real phones tested. Merged in pull request 19.
- **2026-12-24:** Built the desktop layouts for both games, the menu and Browse. Tested with two players on the local database at three desktop sizes. Phone screens measured the same before and after. Voice was not tested.
- **2026-12-24:** `NEXT_PUBLIC_FIRESTORE_EMULATOR` alone does not make the app local. `next.config.ts` replaces it with `FIRESTORE_EMULATOR_HOST`, and without that the app uses the live database.
- **2026-12-23:** Feedback is now emailed to the owner as well as saved. Added `nodemailer`. The email has its own design and a button that opens a ready-written reply. A plain test email reached the owner through real Gmail. The designed one was checked in a browser only.
- **2026-12-23:** Removed the number of cards from the landing page, the README and these notes.
- **2026-12-23:** Added the landing page and the feedback page, and moved the game to `/play`. Reworked the chat: it sits beside the card on desktop, shows the question on phones, previews new messages, shows times and "Sending…", returns failed messages, wraps long links, keeps your place while you read older messages, and no longer marks old messages unread after a refresh. Added `npm run dev:emulator`. Tested on the emulator with two tabs at phone and desktop size. The 9 rules tests and 6 card tests pass. Voice and real phones were not tested. Not merged or deployed, and the new rules are not published.
- **2026-12-23:** Voice calls connected but were silent, because the app never called `play()` on the other person's audio. Fixed in `VoiceControls.tsx`. Still needs a real call between two phones. Not deployed yet.
- **2026-12-23:** Added an end-of-game summary, made online scores match on both devices, removed the unused files and rewrote the README. Remaining work is in the GitHub issues.
- **2026-12-23:** Built Truth or Dare with its own cards, added more questions and completed the unfinished ones, redesigned the cards and screens, and reworked setup and the Back button. Fixed held-back updates in Safari's engine. Tested in three browser engines against a local emulator. Voice still not tested. Not deployed.
- **2026-12-23:** Fixed the known bugs: repeats and blanks, intensity buttons, back arrow, chat button, online scores, online refresh, room error messages, same names in chat, flip back, and the "Copied!" message. Closing the chat panel no longer unmounts the voice call. Hid question numbers and made questions random on every visit. Updated Next.js to 16.5.3 and ran `npm audit fix` (38 findings down to 4). Tested in the browser with two tabs on a local emulator. Voice was not tested. Not committed or deployed.
- **2026-12-23:** Played a two-player online game on the live site under the new rules: create, invite link, sync and chat work. Voice was not joined. Test room `IYUK2` can be deleted in the Firebase console.
- **2026-12-23:** The owner published the new Firestore rules. Checked live: questions load; listing rooms and deleting anything are refused.
- **2026-12-23:** Wrote new Firestore rules and 8 passing emulator tests, and added length limits to the name and chat inputs. Not deployed.
- **2026-12-23:** Finished the security review. Nothing was fixed or deployed.
- **2026-12-23:** Ran the app locally and checked Home, Browse and Game setup. Created this folder and linked it from `AGENTS.md`. Added `.claude/launch.json` for the browser preview. No app code changed.

## Known issues

1. **The unused `questions` collection in Firestore still has repeats and blanks.** It has no effect on the app.
2. **Online scores can differ** if a device misses moves while offline or refreshing.
3. **The landing page is 1px too wide for a moment on phones** while the card is dealt. Also on the live site before step 17.

### Housekeeping

- Security fixes are pending. Details are kept out of this public repository.
- Old rooms and messages are never deleted unless a player or the owner does it. Rooms from before encryption hold plain text chats.
- `Game.tsx` holds most of the app in about 600 lines.
