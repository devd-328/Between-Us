# SEO plan

Written 2026-12-27. **Status: steps A and B are built (2026-12-29) on the branch `seo-foundation`, not merged. The owner has not read the pages.** The research and its limits are at the end.

## Goal

Reach the first page of Google for specific searches that match what the app does: two people, far apart, playing in the browser, free, with no sign-up.

Nobody can promise first place. An older study by Ahrefs found that almost 95% of new pages did not reach the top 10 within a year. The ones with a chance answer a narrow search better than the rest. So we start narrow and widen when Google shows us what works.

| When | What to expect [ASSUMED] |
|---|---|
| Weeks 1 to 4 | Pages are indexed, few visitors |
| Months 2 to 3 | Longer searches appear on pages 2 to 5 |
| Months 4 to 6 | A few longer searches reach page 1 |
| Month 12 | A chance at "long distance couple games online" |

## Where the site is today

- **Good:** pages arrive as ready HTML, titles and link previews exist, everything is on HTTPS.
- **Missing until step A is live:** `robots.txt` and `sitemap.xml` both return 404. There are no canonical addresses and no structured data.
- **The main problem:** only the landing page has text a searcher would want. The game itself is one address, `/play`, with almost no text. Google has nothing to show for "truth or dare long distance".
- **The address:** `between-us-game-nine.vercel.app` is hard to remember and to link to. "Between Us" is also the name of other games, so the name alone will not bring people in.

## Which searches to go for

All of these are real Google suggestions. Search volumes are [TBD].

| Group | Examples | Chance |
|---|---|---|
| **Long-distance games** | "long distance couple games online free", "long distance relationship games to play over the phone", "games to play with long distance boyfriend on phone" | Best fit. Small sites already show up here |
| **Truth or dare, far apart** | "truth or dare for long distance couples online", "truth or dare online for couples" | Best fit. Most results are lists of questions, not a game for two phones |
| **Long-distance questions** | "long distance relationship questions game", "long distance relationship questions on the phone" | Medium. Big magazines rank, few let you play |
| **Breaking the ice, for two** | "ice breaker games for two people", "icebreaker questions for new couples" | Medium |
| **On a call** | "games to play over call with boyfriend", "games to play on facetime with 2 people" | Medium |
| **Broad** | "questions for couples", "ice breaker questions", "couple games" | Not now. Large sites, and "ice breaker questions" is mostly about work meetings |

**Leave out:** "with strangers", "spicy", "drinking" and "intimate" searches. The cards are romantic at most, and those visitors would leave.

## Step A: the foundation

- [x] Keep the site address in one place in the code: `src/lib/site.ts`.
- [x] Add `sitemap.ts` and `robots.ts`, and a canonical address on every page. `/play?room=…` points to `/play`, so invite links are not listed as separate pages.
- [x] Give `/play` its own description.
- [x] Add structured data to the landing page: the site's name, and that it is a free web app. No invented ratings. Google no longer shows FAQ results, so no FAQ markup.
- [x] Add the site to Google Search Console, as a "URL prefix" property (2026-12-29). Its tag is in `layout.tsx` and must stay there.
- [ ] After the deploy, click Verify and submit `sitemap.xml`. Bing Webmaster Tools can import the site from there.
- New guide pages must be added to `GUIDES` in `src/lib/site.ts`, with their own canonical address.

**Later: own domain.** The owner does not want to buy one yet (2026-12-27). The steps here work on the `vercel.app` address. When it is bought:

- Redirect the old address permanently, so old links, invites and most of the Google progress carry over.
- Saved cards, games in progress and installed apps belong to the old address and will not move.
- Check that Firebase and Agora accept the new address.

## Step B: pages people search for

Each page has cards to flip at the top, a Play button, a short introduction, a chosen set of cards as readable text, and links to the other pages. `FlipCard` and `deck.json` already do most of this.

| Order | Page | Title in Google |
|---|---|---|
| 1 | `/` (rewrite title and intro, keep the headline) | Free Online Games for Couples, Near or Far \| Between Us |
| 2 | `/truth-or-dare-online` | Truth or Dare Online for Couples, on Two Phones |
| 3 | `/long-distance-relationship-games` | Long-Distance Relationship Games to Play Online |
| 4 | `/long-distance-relationship-questions` | Long-Distance Relationship Questions to Ask Tonight |
| 5 | `/ice-breaker-games-for-two` | Ice Breaker Games and Questions for Two People |

Rules for these pages:

- One page for one kind of search. Many near-identical pages break Google's spam rules and can push the whole site down.
- The games guide recommends other people's games too. A guide that only names its own game is not useful.
- Long-distance pages leave out the `together` dares, which need both people in one place.
- New questions about being apart are written on their page, not added to the deck: couples who live together would get them too.
- No card counts, in titles either (rule 14). Most rival titles have a number, so ours must win with "play it now".
- The owner reads every page before it goes live.

Later, only if Search Console shows interest: truth or dare over text, what-if questions for couples, late-night questions, games for a video call.

## Step C: links from other sites

New sites rarely rank without links. The owner posts these, and I can draft them.

- [ ] Link from devdas.tech and from the GitHub repository's website field.
- [ ] List it on Product Hunt, itch.io and AlternativeTo.
- [ ] Share it in long-distance and couples communities, after reading each one's rules on self-promotion. Say that you made it.
- [ ] Write to sites that already list long-distance games, such as Paired, Marriage.com, Pinkvilla, Legit.ng and Lasting the Distance. Offer a free game with no sign-up.
- [ ] Post the promo videos as Reels, Shorts and TikToks with the site address.
- Never buy links or post fake reviews.

**Date to aim for:** Valentine's Day, 2027-02-14. Pages should be live by mid-January, and messages to other sites sent in the same weeks.

## Step D: check and improve

Once a month, in Search Console:

- Searches in positions 8 to 20: improve that page first.
- Many views but few clicks: rewrite the title and description.
- Searches with no matching page: consider one new page.
- Not indexed after a month: find out why before adding more pages.

Watch four numbers: pages indexed, views in search, clicks, and searches on page 1.

## Before promoting widely

- **Free limits:** online games stop at 250 a day and calls at about 330 a month. The one-device games and these pages do not use the database. If one post does well, online players will see the limit message.
- **Limits go live first:** finish step 19 in [06-PLAN.md](06-PLAN.md).
- **Legal pages:** step 12 says a lawyer reads them before wide promotion.
- **Sign-in for rooms:** step 1 is still open.

## Questions for the owner

1. Is it right to aim the pages at couples first, and friends second?
2. Is it fine to show a selection of cards as text on public pages?

## Research and its limits

Checked on 2026-12-27: the live site's HTML, Google's search suggestions (English, United States), web searches for the main phrases, and six pages from smaller rivals.

- The web search tool is not Google's own ranking. "Shows up" above means it appeared in that tool.
- Not checked: search volumes, exact Google positions, whether Google has indexed the site, and page speed (the free Google test was over its daily limit).
- Small rivals seen: Couple Zone, Connected, Rare Pike and Couplescade. The four pages of theirs we compared had about 850 to 1,300 words, and most used breadcrumbs or article markup.

Sources: [Ahrefs on time to rank](https://ahrefs.com/blog/how-long-does-it-take-to-rank/), [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [Google on FAQ results](https://developers.google.com/search/docs/appearance/structured-data/faqpage).
