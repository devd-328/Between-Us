# Progress

## Change log

Newest first.

- **2026-12-23:** Voice calls connected but were silent, because the app never called `play()` on the other person's audio. Fixed in `VoiceControls.tsx`. Still needs a real call between two phones. Not deployed yet.
- **2026-12-23:** Added an end-of-game summary, made online scores match on both devices, removed the unused files and rewrote the README. Remaining work is in the GitHub issues.
- **2026-12-23:** Built Truth or Dare with 128 cards, grew the questions from 299 to 479 and completed the unfinished ones, redesigned the cards and screens, and reworked setup and the Back button. Fixed held-back updates in Safari's engine. Tested in three browser engines against a local emulator. Voice still not tested. Not deployed.
- **2026-12-23:** Fixed the known bugs: repeats and blanks, intensity buttons, back arrow, chat button, online scores, online refresh, room error messages, same names in chat, flip back, and the "Copied!" message. Closing the chat panel no longer unmounts the voice call. Hid question numbers and made questions random on every visit. Updated Next.js to 16.5.3 and ran `npm audit fix` (38 findings down to 4). Tested in the browser with two tabs on a local emulator. Voice was not tested. Not committed or deployed.
- **2026-12-23:** Played a two-player online game on the live site under the new rules: create, invite link, sync and chat work. Voice was not joined. Test room `IYUK2` can be deleted in the Firebase console.
- **2026-12-23:** The owner published the new Firestore rules. Checked live: questions load; listing rooms and deleting anything are refused.
- **2026-12-23:** Wrote new Firestore rules and 8 passing emulator tests, and added length limits to the name and chat inputs. Not deployed.
- **2026-12-23:** Finished the security review. Nothing was fixed or deployed.
- **2026-12-23:** Ran the app locally and checked Home, Browse and Game setup. Created this folder and linked it from `AGENTS.md`. Added `.claude/launch.json` for the browser preview. No app code changed.

## Known issues

1. **The unused `questions` collection in Firestore still has repeats and blanks.** It has no effect on the app.
2. **Online scores can differ** if a device misses moves while offline or refreshing.

### Housekeeping

- Security fixes are pending. Details are kept out of this public repository.
- Old rooms and messages are never deleted.
- `page.tsx` holds most of the app in about 600 lines.
