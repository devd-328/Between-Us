# Features

Statuses: **Works** (seen working in the browser on 2026-12-23), **Bug** (see [08-PROGRESS.md](08-PROGRESS.md)), **Not tested** (code exists, not tried).

| Feature | Status |
|---|---|
| Landing page with a Play button and a card to flip | Works |
| Four guide pages with cards to flip: truth or dare online, long-distance games, long-distance questions, ice breakers for two | Work on desktop and phone sizes (2026-12-29). Not read by the owner, not merged |
| Feedback page: form, portfolio, contact links | Works on the emulator with a fake mail server. The live site needs the Gmail variables in Vercel for emails, and the new `firestore.rules` published for saving |
| Privacy policy and terms pages, linked from the footer, the game setup and the feedback form | Work on desktop and phone sizes (2026-12-25). Not read by the owner or a lawyer |
| End-to-end encrypted chat | Works on the live site with two browser tabs (2026-12-25), and with a long chat on the emulator. Not tried on a real phone |
| Save chat, at the end of an online game | Works in Chromium at phone and laptop sizes. The share menu was only simulated, not tried on a real phone |
| Delete chat for both players, at the end of an online game | Works on the live site (2026-12-25), and with a chat longer than one batch on the emulator |
| Game menu with a half-hidden question | Works |
| Browse: random order, flip, next card, back | Works |
| Browse: category filters | Not tested |
| Save cards | Works. Kept on the device until removed (2026-12-25) |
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
| Voice call | Works between two Chromium windows with a fake microphone: both sides hear, it survives closing the chat, a second call works, and joining from a second tab moves the call there (2026-12-25). Echo from loudspeakers cannot be tested here. Mute and speaker were not tested. Needs a real call between two phones |
| Limits: 250 new online games a day, 660 call joins a month, 15 minutes for each call | Work in Chromium on the local database, with real Agora calls and fake microphones (2026-12-27). The call was ended by a 40-second token, not by waiting 15 minutes. Not merged, and the new `firestore.rules` are not published |
| "Is in the call" badge on the card screen | Works at 320px. If a player's browser closes during a call, the badge stays until they come back |
| Share menu for the invite, on phones | Works with a simulated share menu. Not tried on a real phone |
| Link preview picture, app icon, home screen | The tags and files are served. Not tried in a real messaging app or on a home screen |
| Install button on the landing page, phones only | Works with a simulated install event (Android) and a simulated iPhone, at 320px, 375px and on its side (2026-12-25). Not tried on a real phone |
| Screen stays on during a game | The request is made and released at the right times, with a simulated lock. Not tried on a real phone |
| Closing the tab: continue the game, host and guest rejoin from the link | Works in Chromium and Safari's engine on the local database (2026-12-25) |
| Screen sizes | Home and game checked from 320px to 1920px, and a phone on its side |
| Browsers | Chrome, Firefox and Safari engines, on a PC. No real iPhone or Android phone yet |
