# Progress

## Change log

Newest first.

- **2026-12-23:** Played a two-player online game on the live site under the new rules: create, invite link, sync and chat work. Voice was not joined. Test room `IYUK2` can be deleted in the Firebase console.
- **2026-12-23:** The owner published the new Firestore rules. Checked live: questions load; listing rooms and deleting anything are refused.
- **2026-12-23:** Wrote new Firestore rules and 8 passing emulator tests, and added length limits to the name and chat inputs. Not deployed.
- **2026-12-23:** Finished the security review. Nothing was fixed or deployed.
- **2026-12-23:** Ran the app locally and checked Home, Browse and Game setup. Created this folder and linked it from `AGENTS.md`. Added `.claude/launch.json` for the browser preview. No app code changed.

## Known issues

### Confirmed

1. **Duplicate questions.** Firestore has 788 question documents but only 299 different questions. Most appear two or three times, so cards repeat.
2. **Blank questions.** 2 documents have no text, category or intensity. They show as empty cards.
3. **Intensity buttons do not match the data.** Mild, Spicy and Deep pick levels 1, 2 and 3, but questions go up to 5. "Deep" shows only What If questions. The `deep`, `relationship` and `late-night` questions (386 documents) appear only on Random.
4. **The Browse back arrow barely responds.** The title sits on top of it, because the `filter` in `brand-gradient-text` puts the title in front. Adding `z-10` to the button in `src/app/page.tsx` should fix it.
5. **Lint reports 9 errors and 9 warnings.** Type checking passes.

- **The online chat button is misplaced.** It sits near the middle and scrolls away, instead of staying at the top right. Its classes in `page.tsx` include both `fixed` and `relative`, and `relative` wins.
- **Online scores differ between devices.** Answered and Skipped are counted on each device and never synced.

### Found in the code, not yet reproduced

6. **Refreshing an online game drops you out of the room.** The room code and role are not saved, so the game carries on as a local one.
7. **Failed room actions show no message.** Creating or joining a room only logs the error, so a rejected join looks like nothing happened.
8. **Chat tells people apart by name,** so two players with the same name both look like "me".
9. **"Tap to flip back" does nothing in Game Mode.** Tapping only ever flips the card to the question.
10. **"Copied!" shows even when copying the invite link fails.**

### Housekeeping

- Security fixes are pending. Details are kept out of this public repository.
- Old rooms and messages are never deleted.
- `page.tsx` holds the whole app in 734 lines.
- Unused files are listed in [03-ARCHITECTURE.md](03-ARCHITECTURE.md).
