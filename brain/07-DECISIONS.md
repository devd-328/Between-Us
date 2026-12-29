# Decisions

Newest first. Add the date, the decision and the reason.

| Date | Decision | Why |
|---|---|---|
| 2026-12-29 | [CONFIRMED] Count visits with Vercel Analytics | The owner asked for it |
| 2026-12-29 | Everything after `?` or `#` is cut from the page address before it goes to Vercel Analytics | Its script sends the whole address. For an invite link that includes the key to the encrypted chat |
| 2026-12-29 | [ASSUMED] The guide pages speak to couples first and friends second, and show some cards as text | The owner asked for the pages. The plan had both as open questions |
| 2026-12-29 | New long-distance questions are only on their page, not in the deck | The game does not know if players live apart, so couples at home would get them too |
| 2026-12-27 | [CONFIRMED] No own domain for now. SEO starts on the `vercel.app` address | The owner does not want to buy one yet |
| 2026-12-27 | [CONFIRMED] Limit online games each day, calls each month and the length of a call, before adding sign-in | The owner chose, after the load test showed the free plans run out |
| 2026-12-27 | [CONFIRMED] 250 games a day, about 330 calls a month (660 joins), 15 minutes | 250 long games (20 cards, 20 messages) use about 80% of the free Firestore writes. 660 joins of 15 minutes are 9,900 of Agora's 10,000 free minutes |
| 2026-12-27 | The database rules do the counting | It needs no new service or key, and two players cannot both take the last place |
| 2026-12-25 | [CONFIRMED] An install button for phones, without offline play | The owner chose. Offline play is a bigger change and can leave players on an old version |
| 2026-12-25 | The button is on the landing page only, and computers do not get it | The owner asked about phones |
| 2026-12-25 | [CONFIRMED] Each player has one place in the call, and a headphones tip shows during calls | The owner heard a lot of echo with both devices in one room. The browser cannot remove that echo, but a player in two tabs also heard themselves |
| 2026-12-25 | [CONFIRMED] The open game, with the chat key, stays on the phone after the tab closes | The owner chose all seven phone improvements after hearing the privacy trade-off. Closing the tab lost the game, and locked the host out |
| 2026-12-25 | [ASSUMED] It is kept for 7 days after it was last open, and removed when the player leaves the game | Long enough to finish a game another day, without keeping a chat key forever |
| 2026-12-25 | When both seats are taken, joining with the host's name returns the host's seat | Rejoining already works by name for the guest. Before the guest joins, the host's name is still refused |
| 2026-12-25 | No swipe, vibration or offline mode for now | Less useful than the rest |
| 2026-12-25 | [CONFIRMED] Rooms and chats are not deleted automatically. This replaces the 30 days below | The owner chose: the chat is encrypted and players can delete it. The cleanup was never set up in Vercel |
| 2026-12-25 | [CONFIRMED] The chat is end-to-end encrypted, and the owner cannot read it | The owner asked |
| 2026-12-25 | Rooms are joined with the whole invite link, not the 5-letter code | The code is too short to be a key and is in the database |
| 2026-12-25 | The room code is worked out from the secret | A damaged link gives an error instead of a chat that looks empty, and rooms need no new field |
| 2026-12-25 | Names and the game are not encrypted | More work, and the owner asked about the chat. The privacy policy says so |
| 2026-12-25 | [CONFIRMED] No browser pop-ups anywhere, only the site's own dialog | The owner asked |
| 2026-12-25 | [CONFIRMED] Either player can delete the chat for both, before rooms have sign-in. Anyone with the room code could do it too | The owner chose the button now over sign-in first. The privacy policy says so |
| 2026-12-25 | Whoever deletes the chat leaves the message "Deleted the chat." | The other player knows it is not a fault, and rooms need no new field |
| 2026-12-25 | [CONFIRMED] Players can save the chat as a text file, only on the end screen. The chat panel stays as it is | The owner chose. Chats are deleted after 30 days |
| 2026-12-25 | [CONFIRMED] Delete online rooms and chats after 30 days | The owner chose. Replaced the same day, see above |
| 2026-12-25 | A daily Vercel schedule deletes them, not Firestore's expiry (TTL) | TTL needs a paid plan and a date on every room, so it would miss the old ones. This replaces "No cron job" from 2026-12-23, which was about keeping the site awake |
| 2026-12-25 | The job calls Firestore's REST API, without `firebase-admin` | No new package for two kinds of request |
| 2026-12-25 | [CONFIRMED] Add a privacy policy and terms of service | The owner asked |
| 2026-12-25 | [ASSUMED] Players must be 16 or over, and the setup screen says so | Some cards are flirty, and there is chat and voice. Rules for children's data are strict |
| 2026-12-25 | [ASSUMED] The law of Pakistan and the courts of Karachi apply | The owner lives there |
| 2026-12-25 | [ASSUMED] The policy promises an answer to data requests within 30 days, and that the owner opens rooms only to fix problems, answer requests or reports, or follow the law | The owner must be able to keep these |
| 2026-12-25 | Names belong to one game. They stay through a refresh, "Play again" and mode changes, and clear on a new game. A guest who reopens an invite keeps their name | The owner saw old names on the setup screen, and rejoining needs the same name |
| 2026-12-25 | [CONFIRMED] Play is always on the first screen, and wide pages fill the width | The owner asked |
| 2026-12-24 | [CONFIRMED] Desktop gets its own layouts, with the chat open from the start. Phones stay as they are | The owner found the sides empty and did not want to keep opening the chat |
| 2026-12-23 | The reply is a button that opens a ready-written email. Visitors get no automatic email | Anyone could type a stranger's address into the form and have the site email them |
| 2026-12-23 | [CONFIRMED] Email every feedback message to the owner, with Nodemailer through Gmail | The owner asked. Same setup as devdas.tech |
| 2026-12-23 | [CONFIRMED] Never show the number of cards anywhere | The owner will keep adding cards |
| 2026-12-23 | [CONFIRMED] Add a landing page with a Play button, and a feedback page with the owner's portfolio | The owner asked |
| 2026-12-23 | [ASSUMED] Feedback is also saved in Firestore | A message is not lost when an email fails |
| 2026-12-23 | [ASSUMED] The feedback page uses the contact links already public on devdas.tech, without the phone number | Nothing new is made public |
| 2026-12-23 | The game moved to `/play`, and old invite links redirect | The landing page needed `/` |
| 2026-12-23 | [CONFIRMED] Dares are romantic at most, cards are in English, and the look stays night sky | The owner chose |
| 2026-12-23 | Cards live in the app, not Firestore | About 63 visits a day could use up the free reads. The games on one device now need no database |
| 2026-12-23 | No cron job | Neither Vercel nor Firestore was found to pause for inactivity. Vercel pauses for too much use, which a cron job adds to |
| 2026-12-23 | Truth or Dare is marked by `choose` in the room history | Works with the live database rules |
| 2026-12-23 | [CONFIRMED] Hide question numbers, and show random questions on every visit | The owner asked |
| 2026-12-23 | [ASSUMED] Mild is levels 1 and 2, Spicy is 3, Deep is 4 and 5 | Every question belongs to one button, and the database rules stay the same |
| 2026-12-23 | A refresh during a game returns to the same card | Otherwise a refresh would lose the game. New games start random |
| 2026-12-23 | Count online scores on each device instead of storing them | Storing them needs a rules change. This works with the live rules |
| 2026-12-23 | A guest cannot use the host's name | Chat tells players apart by name |
| 2026-12-23 | Player 2's name cannot change once set | Stops a third person taking the seat. Rejoining needs exactly the same name |
| 2026-12-23 | Keep security details out of this folder | The repository is public |
| 2026-12-23 | Write the brain from the code, and leave the PRD and README unchanged | Both are partly out of date |
| 2026-12-23 | Nine numbered brain files | Same shape as the owner's other projects, sized for a small app |

## Earlier, from the git history

| Date | Decision | Why |
|---|---|---|
| 2026-05-10 | Agora for voice, Firestore for chat | Reason not recorded |
| 2026-05-05 | Rooms store question IDs, not list positions | Positions put the two devices out of sync |
| 2026-05-05 | Only the active player can use the deck online | Reason not recorded |
