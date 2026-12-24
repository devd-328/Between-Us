---
last_updated: 2026-12-25
---

# Brain index: Between Us

This folder is the single source of truth for the project. If something is not here or in the code, it is not a fact.

**Right now:** The desktop layouts (step 11) and the wider landing page are merged (pull request 19). The desktop setup and waiting screens are merged (pull request 20). The name fix and new back button are merged (pull request 21). The privacy policy, the terms, the daily cleanup of old rooms and the Save chat button are merged and live (pull request 22). Whether the three cleanup variables are set in Vercel is [TBD], and without them nothing is deleted (step 13 of the plan). The Delete chat button and the new dialogs are merged (pull request 23); whether its `firestore.rules` were published is [TBD] (step 15). End-to-end encryption of the chat is built on the branch `encrypt-chat`, not merged. Its rules must be published right after it is deployed, not before (step 16). A landing page, a feedback page, a reworked chat and the fix for silent voice calls were merged and deployed on 2026-12-23 (pull request 18). Feedback needs the new `firestore.rules` published and the Gmail variables in Vercel; whether that was done is [TBD]. Next: try chat and voice on two real phones, then anonymous sign-in (step 1 of [06-PLAN.md](06-PLAN.md)).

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
