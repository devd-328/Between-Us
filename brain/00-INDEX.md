---
last_updated: 2026-12-29
---

# Brain index: Between Us

This folder is the single source of truth for the project. If something is not here or in the code, it is not a fact.

**Right now:** The first two parts of the SEO plan (step 20, [09-SEO.md](09-SEO.md)), with four new pages, are merged and live (pull request 31). The owner still has to read the pages. The site is added to Google Search Console, but not verified yet: Google's tag is on the branch `search-console`, not merged. Visitor statistics from Vercel (step 22) are live (pull request 32). A printable card pack is ready for the owner to sell (step 21). A load test for 1,000 players passed on a local database, but the free Firestore plan would run out during the day (see [08-PROGRESS.md](08-PROGRESS.md)). Limits on online games and calls (step 19) are merged (pull request 30). Whether the new `firestore.rules` are published is [TBD]. Until they are, new rooms and calls are refused. Seven phone improvements (step 17) are merged (pull request 26). An echo fix for voice calls is merged (pull request 27). The README has new text and screenshots, merged (pull request 28). An install button for phones (step 18) is merged (pull request 29). The desktop layouts (step 11) and the wider landing page are merged (pull request 19). The desktop setup and waiting screens are merged (pull request 20). The name fix and new back button are merged (pull request 21). The privacy policy, the terms, and the Save chat button are merged and live (pull request 22). The 30-day cleanup from that pull request never ran and is removed (pull request 24). The Delete chat button and the new dialogs are live (pull request 23). End-to-end encryption of the chat is live (pull request 24), and its `firestore.rules` are published. Rooms from before it still hold plain text until the owner deletes them (step 13). A landing page, a feedback page, a reworked chat and the fix for silent voice calls were merged and deployed on 2026-12-23 (pull request 18). Feedback emails need the Gmail variables in Vercel; whether they are set is [TBD]. Next: try chat and voice on two real phones, then anonymous sign-in (step 1 of [06-PLAN.md](06-PLAN.md)).

## Files in this folder

| File | What it holds |
|---|---|
| [00-INDEX.md](00-INDEX.md) | This map and the session routine |
| [01-OVERVIEW.md](01-OVERVIEW.md) | What the app is, who it is for, scope |
| [02-RULES.md](02-RULES.md) | Rules for every work session |
| [03-ARCHITECTURE.md](03-ARCHITECTURE.md) | Tech, folders, data, online sync, voice |
| [04-DESIGN-SYSTEM.md](04-DESIGN-SYSTEM.md) | Colours, type, cards, motion |
| [05-FEATURES.md](05-FEATURES.md) | Every feature and whether it works |
| [06-PLAN.md](06-PLAN.md) | Next steps in order |
| [07-DECISIONS.md](07-DECISIONS.md) | What was decided and why |
| [08-PROGRESS.md](08-PROGRESS.md) | Change log and known issues |
| [09-SEO.md](09-SEO.md) | Plan for being found on Google |

[PRD.md](../PRD.md) is older and partly out of date. Where it disagrees with this folder, this folder wins.

## Status tags

| Tag | Meaning |
|---|---|
| [CONFIRMED] | The owner said it, or it exists in the code or data |
| [ASSUMED] | A guess that needs the owner's approval |
| [TBD] | Unknown, ask the owner |

Untagged statements about the app were read from the code on the `last_updated` date.

## Session routine

- **Start:** read this file, `02-RULES.md`, the current step in `06-PLAN.md`, and `08-PROGRESS.md`. Open other files when the task needs them.
- **During:** log decisions in `07-DECISIONS.md`. Tag guesses [ASSUMED].
- **End:** tick the plan, update `05-FEATURES.md` and `08-PROGRESS.md`, and change the "Right now" line above.
