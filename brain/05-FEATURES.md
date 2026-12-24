# Features

Statuses: **Works** (seen working in the browser on 2026-12-23), **Bug** (see [08-PROGRESS.md](08-PROGRESS.md)), **Not tested** (code exists, not tried).

| Feature | Status |
|---|---|
| Landing page with a Play button and a card to flip | Works |
| Feedback page: form, portfolio, contact links | Works on the emulator with a fake mail server. The live site needs the Gmail variables in Vercel for emails, and the new `firestore.rules` published for saving |
| Privacy policy and terms pages, linked from the footer, the game setup and the feedback form | Work on desktop and phone sizes (2026-12-25). Not read by the owner or a lawyer |
| End-to-end encrypted chat | Works with two browser tabs on the emulator, also with a long chat. Not tried on a real phone |
| Save chat, at the end of an online game | Works in Chromium at phone and laptop sizes. The share menu was only simulated, not tried on a real phone |
| Delete chat for both players, at the end of an online game | Works on the emulator with two players and a chat longer than one batch. The live site needs the new `firestore.rules` published |
| Old rooms deleted after 30 days | Works on the emulator. The live site needs three variables in Vercel, and it has never run there |
| Game menu with a half-hidden question | Works |
| Browse: random order, flip, next card, back | Works |
| Browse: category filters | Not tested |
| Save cards | Not tested. Kept through a refresh, until the tab closes |
| Setup: one device, new room, join room | Works |
| Truth or Dare, one device and online | Works |
| Question Cards, one device | Works |
| Question Cards, online | Works |
| End of game: each player's score, play again, keep playing, go home | Works, one device and online. Either player can end an online game |
| Refresh and browser Back during a game | Works |
| Online: card, turn and score sync | Works |
| Chat, unread badge, message preview | Works with two browser tabs. Not tried on a real phone with its keyboard |
| Chat: failed messages come back to the box, Back closes the chat on phones, card usable beside the chat on desktop | Works |
| Desktop setup and waiting screens | Work in Chromium, Firefox and Safari engines, from 1024x530 to 2560x1300 (2026-12-25) |
| Desktop layouts: chat open beside the card, player panels, menu cards, Browse columns | Works at 1024, 1536 and 1920px wide in Chromium, with two players on the local database (2026-12-24) |
| Voice call, mute, speaker | Was silent, fixed 2026-12-23 and not deployed. Needs a real call between two phones. The call should survive closing the chat panel |
| Screen sizes | Home and game checked from 320px to 1920px, and a phone on its side |
| Browsers | Chrome, Firefox and Safari engines, on a PC. No real iPhone or Android phone yet |
