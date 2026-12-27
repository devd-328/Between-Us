# Plan

**Status:** On 2026-12-23 the owner asked to fix everything. What is left needs the owner. Do not start a step without a yes.

## Proposed first steps

- [ ] **1. Security.** Review done 2026-12-23. Ask the owner for the findings.
  - [x] Write and test new database rules
  - [x] Deploy the rules (published by the owner, checked 2026-12-23)
  - [x] Play one online game on the live site
  - [x] Update Next.js and the other flagged packages (the last finding needs Firebase 13, a breaking update)
  - [ ] Add anonymous sign-in for rooms and voice
- [ ] **2. Clean the old question data (optional).** The app no longer uses it. Remove duplicate and blank questions from Firestore, and stop `seed.js` adding them again. Needs admin access and a backup.
- [x] **3. Fix the intensity buttons.**
- [x] **4. Fix the Browse back arrow.**
- [x] **5. Fix refresh in an online game.**
- [ ] **6. Test what is marked "Not tested"** in [05-FEATURES.md](05-FEATURES.md), on desktop and phone.

- [x] **7. Truth or Dare, more cards, new look, better flow** (2026-12-23)
- [ ] **8. Owner reads the new cards** in `src/lib/deck.json` and tries both games on real phones.
- [x] **9. Delete unused files** (2026-12-23)
- [ ] **10. Landing page, feedback page and better chat.** Built 2026-12-23.
  - [ ] Owner reads and publishes the new `firestore.rules`
  - [ ] Owner adds `GMAIL_USER` and `GMAIL_PASS` in Vercel
  - [ ] Merge, then send one message from the live feedback page
  - [ ] Try the chat on a real iPhone and Android phone, with the keyboard open
- [x] **11. Desktop layout.** Built 2026-12-24. Every `/play` screen was one 460px column on wide screens.
  - [x] Online game: players, card and an always-open chat with the call buttons, side by side
  - [x] One device: a player on each side of the card
  - [x] Menu: the three games as cards
  - [x] Setup and waiting screens: a card on the left, the form or room code on the right (2026-12-25)
  - [x] Browse: filters on the left, saved cards on the right
- [ ] **12. Privacy policy and terms.** Built 2026-12-25.
  - [ ] Owner reads both pages and agrees with the promises and choices listed in [07-DECISIONS.md](07-DECISIONS.md)
  - [x] Owner decides how long rooms and chats are kept: until someone deletes them
  - [ ] A lawyer reads both pages before the site earns money or is widely promoted
- [x] **13. Delete rooms after 30 days.** Dropped by the owner 2026-12-25 and removed. It is in the history, in commit `5db30a7`.
  - [ ] Owner deletes the rooms from before encryption in the Firebase console. Their chats are plain text
- [ ] **14. Save chat button.** Built 2026-12-25.
  - [ ] Owner tries it on a real iPhone and Android phone
- [ ] **15. Delete chat button.** Built 2026-12-25. In this order:
  - [x] Owner publishes the new `firestore.rules`
  - [x] Merge (pull request 23)
  - [ ] When rooms get sign-in (step 1), let only the two players delete
- [ ] **16. End-to-end encrypted chat.** Built 2026-12-25. In this order:
  - [x] Merge and deploy (pull request 24)
  - [x] Owner publishes the new `firestore.rules`
  - [x] Try it on the live site with two browser tabs
  - [ ] Owner tries an invite link on two real phones, sent through the apps players use
- [ ] **17. Better on phones.** Built 2026-12-25: share menu for invites, link preview and app icon, screen kept on, games and saved cards kept after the tab closes, calmer stars, voice library loaded on tap, call badge on the card screen.
  - [x] Merge (pull request 26). The database rules did not change
  - [x] Merge the echo fix (pull request 27)
  - [ ] Try a call with headphones and one in two separate rooms
  - [ ] Owner sends an invite on a real iPhone and Android phone, and checks the picture, the share menu and that the screen stays on
  - [ ] Owner reads the changed parts of the privacy policy
- [ ] **18. Install button for phones.** Built 2026-12-25. Android opens Chrome's install prompt, iPhones and iPads show the Share menu steps.
  - [x] Merge (pull request 29). The database rules did not change
  - [ ] Owner installs it on a real iPhone and Android phone, and checks the icon, the full screen and a voice call
- [ ] **19. Limits on games and calls.** Built 2026-12-27. In this order:
  - [ ] Owner reads the new `firestore.rules`, and the changed lines in the privacy policy and terms
  - [ ] Merge, and wait until Vercel has deployed it
  - [ ] Owner publishes the new `firestore.rules` straight away. Between the deploy and this, new rooms and calls are refused
  - [ ] Create a room and join a call on the live site

## After that

[ASSUMED] Ideas: both players write an answer in secret and reveal together, Roman Urdu cards.

## Questions for the owner

1. What is the goal after the fixes?
2. Is the Mild, Spicy and Deep split right? See [07-DECISIONS.md](07-DECISIONS.md).
3. Is anyone using the live site?
4. Can we have a separate test database?
