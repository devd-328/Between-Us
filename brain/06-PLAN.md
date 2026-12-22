# Plan

**Status: the order is [ASSUMED].** The owner has not chosen the next goal yet. Do not start a step without a yes.

## Proposed first steps

- [ ] **1. Security.** Review done 2026-12-23. Ask the owner for the findings.
  - [x] Write and test new database rules
  - [x] Deploy the rules (published by the owner, checked 2026-12-23)
  - [x] Play one online game on the live site
  - [ ] Update Next.js and the other flagged packages
  - [ ] Add anonymous sign-in for rooms and voice
- [ ] **2. Clean the question data.** Remove duplicate and blank questions from Firestore, and stop `seed.js` adding them again. Needs admin access and a backup.
- [ ] **3. Fix the intensity buttons.** Decide how Mild, Spicy and Deep map to the five stored levels.
- [ ] **4. Fix the Browse back arrow.** One class in `page.tsx`.
- [ ] **5. Fix refresh in an online game.**
- [ ] **6. Test what is marked "Not tested"** in [05-FEATURES.md](05-FEATURES.md), on desktop and phone.

## After that

[TBD] Redesign, new features or launch. The owner decides.

## Questions for the owner

1. What is the goal after the fixes?
2. Which questions should Mild, Spicy and Deep each show?
3. Is anyone using the live site?
4. Can we have a separate test database?
