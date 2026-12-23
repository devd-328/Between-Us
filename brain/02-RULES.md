# Rules

1. **No invented facts.** Use [TBD] and ask.
2. **One step at a time.** Finish a step in `06-PLAN.md`, show the owner, and wait for a yes before the next.
3. **Read the Next.js docs first.** This version has breaking changes. Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code.
4. **Codex reviews all code.** Keep changes small and easy to review.
5. **This repository is public.** Never write passwords, keys, `.env.local` values, or details of unfixed security problems in it. Tell the owner about those directly.
6. **Local development uses the real Firestore database.** Creating a room, chatting, or joining voice writes to it. Ask before testing those, or use `npm run dev:emulator`, which runs the app on port 3100 with a local database (needs Java 21+).
7. **Never run `seed.js` without approval.** It adds all the questions again each time. The database rules now block it, since questions are read-only.
8. **Database and rules changes are reviewed first.** Write the script or rules file, let the owner read it, and only then run or deploy it.
9. **No new packages** unless the plan says so.
10. **Follow `04-DESIGN-SYSTEM.md`.** Use the colour names in `globals.css`, not new hex values.
11. **Accessible by default.** Real buttons with labels, visible focus, readable contrast.
12. **Every code step ends with a check:** `npx tsc --noEmit`, `npm run build`, no new lint errors in changed files, and a look at desktop and phone size. If `firestore.rules` or anything the app writes to Firestore changes, also run `firestore.rules.test.mjs`; the command is at the top of that file.
13. **One commit per finished feature or fix.** Work on a branch from the latest `main`, push it, and squash when merging. Open issues only for real work. Do not add AI co-author or "Generated with" lines.
14. **Never show how many cards there are**, in the app, the README, this folder, commits or promo material. The deck keeps growing.
15. **Update the brain** at the end of every session.
