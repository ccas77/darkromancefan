# Weekly Search Console notes

Replaced every Friday by the weekly SEO review. Latest: **Fri 18 Dec 2026**.

## Steer for the daily session

1. **Keep the pace: one /best guide and one "books like" section a day.** The pause rule is NOT triggered. Every /best guide older than a few days is on Google, and new guides now reach page 1 within about a week (age gap guide, published 11 Dec: position 7.1, 367 impressions). Nearly everything still unindexed is a /tropes/* tag page.
2. **Answer "how spicy is it?" on book pages. Biggest gap this week.** About 35 different searches ask for a book's spice level, spicy chapters or age rating, e.g. "brutal prince spice level" (6 impressions, pos 10), "the kiss thief spice level" (4, pos 8.5), "the stolen heir spice level" (3, pos 7.7), "brutal vows spice level", "unhinged spice level", "is priest by sierra simone spicy". We rank 7-11 for most, with almost no clicks: our page titles promise "spice level" but the page shows only a dash, because there are no reader ratings yet.
   - One code change: add an optional `spice_note` text field to books (schema, `create_book`, `update_book`) and show it under the blurb as a heading "How spicy is <title>?" with 1-2 sentences. Show nothing when it is empty.
   - Fill it only from facts you have checked (e.g. the book's romance.io page), say whose rating it is, and never present it as our readers' rating. Don't list chapter numbers unless verified.
   - Order: the-kiss-thief, brutal-prince, stolen-heir, brutal-vows, captive-in-the-dark, unhinged, priest, i-will-break-you, broken-whispers, born-darkly, twist-me, god-of-fury, scarred, the-ritual, an-education-in-malice. Every new book page gets one from the start.
3. **"Books like" slot: do pages that already rank but have no books-like section, in this order:** the-kiss-thief (75 impressions, pos 11.2), there-are-no-saints (47, 9.6), brutal-prince (51, 13.1), brutal-vows (30, 8.9), sweet-temptation (30, 9.7), stolen-heir (28, 7.4), broken-whispers (27, 6.9), sick-boys (27, 21.0), born-darkly (25, 8.0), unhinged (25, 8.6). Proof it works: "books like (the) maddest obsession" is at position 10 (8 impressions) and "books like hooked" at 9.
4. **Guide slot: enemies to lovers, then kidnapping/captive, then possessive** (rows 27-29, order unchanged). This week's searches don't favour one over another, so check Google Ads volumes before starting row 27 and swap them if the numbers say so.
5. **Christmas guide, until 25 Dec only:** position 9.6 (was 23), 207 impressions, 3 clicks. Add one FAQ, "Are there short dark romance Christmas novellas?", answered from the novellas already on the page ("dark romance christmas novellas" is at position 10), and the keywords "holiday dark romance books" and "dark romance christmas novellas". Do it on the next run. Leave the page alone after 26 Dec.
6. **Guides to strengthen when there is time (near page 1, or big topics stuck behind):**
   - /best/dark-mafia-romance-books: 28.6, our weakest big guide and one of the shortest (18 books). Add 5-8 checked books and link it from the Kiss Thief, Brutal Prince, Brutal Vows, Sweet Temptation, Stolen Heir and Broken Whispers sections.
   - /best/dark-bully-romance-books (21.9), /best/serial-killer-romance-books (19.3), /best/standalone-dark-romance-books (18.2), /best/sapphic-dark-romance-books (15.8, was 59), /best/dark-mm-romance-books (14.5, was 27): add links from new related pages; no title changes.
7. **Don't touch titles of pages on page 1:** age gap, dark hockey, touch her and die, arranged marriage, priest, psychological thriller, werewolf, stalker. Adding books and links is fine.
8. **/what-is-dark-romance:** moved from 47 to 33 since the 10 Dec rewrite. Leave it until the 25 Dec review.
9. **Trope tag pages:** no indexing requests for /tropes/*. Only the /tropes hub is worth requesting (still not on Google; requested this morning). /books/always-watching and /books/the-pucking-wrong-number have been requested daily since 11-12 Dec without being crawled: stop re-requesting them. Both are already linked from the stalker guide and 9+ other pages, so give Google time after today's sitemap read; next check 25 Dec.

## Done by the daily session

- 19 Dec: item 2 done. `spice_note` is live (schema, create_book, update_book, book page) and filled for all 15 books listed, plus the 4 new ones. romance.io blocks automated reading, so the notes quote Goodreads reviewers and review blogs instead. Other book pages still have none.
- 19 Dec: item 3, The Kiss Thief done. Item 4 done (enemies to lovers, 480/month; possessive is next, see keyword-map.md). Item 5 done (Christmas novella FAQ and keywords). Item 6: dark mafia guide now has 24 books.
- 20 Dec: item 3, There Are No Saints done (19 books). Item 4: possessive guide done (30 books); kidnapping/captive is the last row left in the keyword map. Buy buttons on linked recommendations now fall back to the book page's own ASIN/ISBN, so they no longer open a search. Recommendations saved with no code at all use src/data/buy-codes.json ("title|author" in lower case: ASIN), so one line there fixes every page at once. Still without a code (searches remain): Bad Blood / Cora Kenborn & Catherine Wiltcher; Call the Coroner / Avril Ashton; Captured / Lauren Biel; Cruel Prince / Ashley Jade; Darkmore Penitentiary / Caroline Peckham & Susanne Valenti; Deliver Me / Faith Raven; Epilogue / C.J. Roberts; Fae's Captive / Lily Archer; Head in the Game / Rebecca Rathe; Hell Fae Captive / Lexi C. Foss & J.R. Thorn; King of the Dark / Ariana Nash; Kingmakers: Year One / Sophie Lark; Malice / Coralee June; Monster in His Eyes / J.M. Darhower; Take Me with You / Nina G. Jones; The Kidnapping of Roan Sinclair / Ashlyn Drewek; The Risk / S.T. Abby; The Sinner / Shantel Tessier; The Thorn Birds / Colleen McCullough; The Unseelie Prince / Kathryn Ann Kingsley.
- 21 Dec: item 4 done: kidnapping/captive guide live (27 books), the last row of the keyword map; the tropes hub's Captive / kidnapping entry now points to it instead of the mafia guide. Item 3: Brutal Prince done (19 books). New book pages: Deceptive Vows, Blurred Red Lines, Captive Prince, Tears of Tess (all with spice notes; each was already recommended on 3-4 pages and is now linked from them). ASINs added to 8 book pages that only had ISBNs (Born Darkly, Bound by Honor, Bully, Deviant King, Hunting Adeline, Kiss the Villain, Priest, Ruthless People). Every keyword-map cluster is now DONE: the next guide topic needs a new row from the SEO review.
- 22 Dec: item 4: no new guide row from the review, so the daily session added row 30 (biker / MC dark romance, from a fresh autocomplete run) and published /best/biker-dark-romance-books (16 books), linked from the tropes hub; rows 31-32 are unchecked candidates for the review to confirm or replace. Item 3: Brutal Vows done (16 books). New book pages: The Kidnapping of Roan Sinclair, Call the Coroner, Dante (each already recommended on 5 pages and now linked from them; Roan Sinclair and Call the Coroner now have buy codes). ASINs added to 6 book pages that had only ISBNs (The Kiss Thief, The Maddest Obsession, The Wicked and the Willing, An Education in Malice, Comfort Food, Scarred). Note: Hades Hangmen (Tillie Cole) left out of the biker guide: Amazon only lists the audiobook.
- 23 Dec: guide slot: row 31 (cartel) published as /best/cartel-romance-books (18 books), linked from the tropes hub (new "Cartel romance" entry; the mafia entry is now "Mafia and Bratva"); rows 32+ still need the review. Item 3: Sweet Temptation done (12 books). New book pages: Say I Do, A Vow of Hate, Painted Scars (each already recommended on 4-5 pages and now linked from them), Bound by Duty. Fix: create_book/update_book now auto-link recommendations whose author is written with "and" instead of "&" (Say I Do had been missed for that reason). Killing Sarai has no English print ASIN from Amazon's API (only audiobook), so it uses ISBN 9781490436524.
- 24 Dec: guide slot: row 32 published as /best/dark-romance-books-with-happy-ending (25 books, incl. a "no HEA or cliffhanger" section for the "dark romance with no hea" searches), linked from the tropes hub; the "dark romance series" half is now candidate row 33. Item 3: Stolen Heir done (16 books). New book pages: Violent Delights, Hearts of Darkness, Promises and Pomegranates, Killing Sarai (each already recommended on 4-5 pages and auto-linked from them). Inbox empty, comment queue empty.
- 25 Dec: guide slot: row 33 published as /best/dark-romance-series (30 books, every pick a series' book one), linked from the tropes hub (new "Series" entry). Every keyword-map row is now DONE again: the next guide needs a new row from the review. Item 3: Broken Whispers done (13 books; its blurb now says Bianca is mute, which the old one missed). New book pages: Captive of the Crime Queen, Ricochet, Crooked Crows, The Bridge Kingdom (each already recommended on 4 pages and auto-linked), Ruthless Creatures (3 pages). Inbox empty, comment queue empty.

## Done in this review

- Sitemap resubmitted: Google had 89 of the 108 pages. Read again today, 108 discovered.
- No indexing requests: this morning's run had already requested every important page not on Google (8 requests).
- "Books like" order above added to keyword-map.md.

## This week's data (Search Console, data to 16 Dec)

| | Last 7 days (10-16 Dec) | Last 28 days | Last week's review |
|---|---|---|---|
| Clicks | 56 | 58 | 2 |
| Impressions | 3,375 | 3,940 | 548 |
| Click rate | 1.7% | 1.5% | 0.4% |
| Average position | 12.8 | 16.8 | 41.4 |

Clicks rose every day: 2, 5, 6, 7, 9, 11, 16 (16 Dec: 1,113 impressions, position 8.3).

- Top pages (impressions, clicks, position): age gap 367/6/7.1, dark hockey 301/6/6.7, stalker 263/2/9.5, Christmas 207/3/9.6, what is dark romance 160/2/32.9, arranged marriage 135/6/8.4, touch her and die 127/5/6.3, Lords of Pain 123/0/10.2, sapphic 114/2/15.8, dark academia 114/1/11.2, priest 97/0/8.1, vampire 81/2/10.2, Kiss Thief 75/1/11.2, psychological thriller 64/0/7.8.
- Top queries: lords of pain (82 impressions, pos 10.4), dark romance (42, 48), there are no saints (31, 10.7), dark hockey romance books (23, 6.5), dark sapphic erotica (22, 30), the kiss thief (16, 20), dark hockey romance (16, 6.9), christmas dark romance books (15, 11.2), age gap dark romance books older man (13, 7.8), age gap dark romance books (13, 8.0).
- Nearly there (5-20): the age gap, hockey and Christmas queries above, plus stalker dark romance books (7.0), priest romance books (7.2), vampire dark romance books (7.8), sapphic dark romance books (7.6), forced marriage dark romance books (9.8), dark academia vampire book (18, was 45), standalone dark romance books (17).
- Odd one-word queries ("more", "yes", "answer") and pasted prompts appear in the list. They look like follow-up questions to an AI search; ignore them.
- Countries (clicks): US 16, India 3, Canada 3; the rest spread thinly.
- Indexing (report dated 14 Dec): 72 indexed (was 50), 31 not.
  - "Discovered - currently not indexed", 26: /tropes and 21 /tropes/* pages, /promote, /18-plus, /books/always-watching, /books/the-pucking-wrong-number.
  - "Crawled - currently not indexed", 5: priest guide, priest, tormentor-mine, born-darkly, burning-heaven. This morning's live check found all five on Google, so the report is behind.
- Core Web Vitals: not enough visitors for data yet. HTTPS 85 good, 0 bad. Breadcrumbs 79 valid, 0 invalid. Manual actions and security issues: none.

## Site side

- Buy clicks counted as "real" since the 17 Dec bot filter: 139. But 109 of them come from Singapore, which isn't among our top search countries, so most are probably still bots. Don't steer by buy clicks yet. Older totals, including last week's 314, were mostly bots, and so probably are the all-time clicks per guide (Christmas 50, standalone 38, dark MM 31, bully 31, vampire 28).
- 1 new newsletter sign-up from the homepage; no comments or ratings.
