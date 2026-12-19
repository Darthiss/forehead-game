# Backlog and roadmap

**Current phase: 6, Trickier rounds** (from the first v2.0 playtest, 2026-12-18). The deck pass (6.1–6.8) is done; 6.9, a game twist, waits for the user to pick one. Phase 4 waits until the user picks it up again. Work on branch `engine-v2`; merges to `main` need the user's OK. · last updated 2026-12-19

**Order from here (set 2026-12-18, after the first v2.0 playtest):** 6.1 → 6.2 → … → 6.8, then 6.9 (a game twist) once the user picks one, then Phase 4. Phase 6 goes first because it acts on what the players said, and Phase 4 would add more members before the deck knows how to pick them.

**Live on `main`:** release **v2.0** (2026-12-18) plus the whole Phase 6 deck pass (6.1–6.8): deck **8XV6** (134 categories, 643 characters, 5,940 pairs), merged 2026-12-19 with the user's OK and checked on the live site (deck code, dice, a rolled word dealing the same as `deal.js`, picture, no errors). `main` and `engine-v2` are at the same commit.

**Start of the next session:** read PLAYTEST.md first: the next real signal is a playtest of the 6.x deck (live since 2026-12-19). Ask the open questions below (Sallie Gardner, the "played by" roles) if they are still open. If the user has picked a twist, do 6.9; otherwise ask whether to start Phase 4. Every batch keeps CLUE_GUIDE §9 (at most ⅓ headliners, at least ⅓ curveballs, no member named after the clue) and skips new tags for characters already in 6+ categories. The weak number is still characters in 2+ categories (65%, target 80%).

## North star

Every round is **one short, literal clue + two characters from different worlds that the players know**. The fun comes from the mismatch (Jesus and Dr. Hibbert are both healers), and the clue is broad enough that working out your own character takes real questioning.

The two goals, and the lever for each:

| Goal | Lever |
|---|---|
| **More fun clues** | Rewrite every clue to the [CLUE_GUIDE](CLUE_GUIDE.md) style; enforce cross-world pairs in code. |
| **More character diversity** | Switch from hand-written fixed pairs to **categories with member lists**: a category with 10 members gives up to 45 pairs instead of 2. Then grow members and categories in batches drawn from [SOURCES](SOURCES.md). |

## Scoreboard

Measured by `tools/validate.js` once it exists (Phase 1.4). The baseline was measured from the inline `GROUPS` on 2026-12-18.

| Metric | Baseline | End of Phase 2 | End of Phase 3 | End of the Phase 6 deck pass | Target |
|---|---|---|---|---|---|
| Clues of 8 words or fewer | 4 / 141 (3%) | 87 / 87 (100%) | 135 / 135 (100%) | 134 / 134 (100%) | 100% |
| Median clue length | 14 words | 5 words | 5 words | 5 words | ≤ 6 |
| Clue categories | 141 groups with fixed pairs | 87 categories | 135 categories | 134 categories (pigs and monkeys retired, "wear no pants" added) | 80+ categories |
| Distinct pairs the game can deal | 285 | 3,081 | 5,583 | 5,940 | 3,000+ |
| Unique characters | 429 (most appear in a single pair) | 520, 31% in 2+ categories | 629, 62% in 2+ categories | 643, 65% in 2+ categories | 400+, ≥ 80% of them in 2+ categories |
| Same-world pairs (Zeus/Poseidon, Loki/Thor, Mario/Link...) | many | 0 | 0 (Greek myth and the Bible deal within their world on purpose) | 0 (same) | 0, enforced by code |
| Generic clues (`eat a lot`, `four fingers`) | ~0 | 24 / 87 (28%) | 39 / 135 (29%) | 40 / 134 (30%) | about 1/3 |

## The session loop (do this every time)

1. Read this file's current phase and any new notes in [PLAYTEST.md](PLAYTEST.md).
2. Take the **next unchecked item** and do only that item.
3. For content work: draft, then `node tools/validate.js`, then `node tools/deal.js <seed> 1-20`, and read each round *as a player*. Would I get my own character in 2 questions? Is the pair funny? Do I know both?
4. Self-review against the checklist in CLUE_GUIDE §8.
5. Tick the item, add a line to the decision log, and put "does the player know X?" doubts under Open questions.
6. Commit the finished item on `engine-v2` and push it (pre-approved by the user). Tell the user what changed and how to playtest it. Merging to `main` (which puts it live) waits for their OK.

---

## Phase 0: Foundations (no gameplay change)

- [x] **0.1 Docs.** CLAUDE.md, CLUE_GUIDE, BACKLOG, SOURCES (TV screenshots transcribed, movies grouped), CATEGORY_BANK, PLAYTEST. Raw inputs moved to `sources/`.
- [x] **0.2 Split index.html** into `index.html` (UI only), `deck.js` (`GROUPS`, `CONTEXT_LABELS`, `SEARCH_OVERRIDES`) and `game.js` (a pure `deal(seed, round, deck) → {clue, p1, p2}`, where Player 1 *is* `p1` and sees `p2`). Load them with plain `<script src>`. End each JS file with `if (typeof module !== 'undefined') module.exports = ...` so Node can load it too.
  - *Done when:* before splitting, a scratch script that evals the old inline code records 20 seeds × rounds 1–10; after splitting, `deal()` reproduces that exactly. The page also still works when opened from disk.
  - *Done 2026-12-18:* all 400 deals (20 seeds × 10 rounds × both roles) plus the empty-seed alert are identical; the data deep-equals the original; Node `require()` works. Headless Edge from `file://` showed 5/5 rounds matching, no page errors, and images loading.
- [x] **0.3 `tools/deal.js`.** `node tools/deal.js <seed> [from-to]` prints `round | clue | Player 1 is | Player 2 is`. This is the main way to judge rounds without two phones.
  - *Done 2026-12-18:* readable two-line blocks per round (with the "from ___" labels), a single round (`banana 7`), and `--json` for scripts. Its JSON matches all 400 page deals in the baseline. Bad arguments exit 1 with a usage line.
- [x] **0.4 Deck code.** Show a 4-character hash of the deck data on the setup screen ("Deck A3F9: both phones should show the same code"). This protects against one phone running a cached old version. Now that the content lives in `deck.js`, a phone can cache it separately from the page, so consider adding a `?v=` suffix to the script tags as well.
  - *Done 2026-12-18:* `deckCode(deck)` in game.js hashes the deck data **plus the source of the dealing functions**, so it changes when either changes. CRLF/LF is normalised, so a Windows checkout and the live site agree (checked). The alphabet has no I/O/0/1. The code is shown under the Reveal button and in `tools/deal.js`'s header. Current code: **NLHR**.
  - *Decided against `?v=`:* GitHub Pages caches files for 10 minutes (`max-age=600`, checked on the live site). The deck code makes a mismatch visible and a reload fixes it, so manual version bumps aren't worth the risk of forgetting one.
- [x] **0.5 Bug: stale image.** `fetchCharacterImage()` doesn't cancel or ignore older requests. If you go back and reveal again quickly, a slow response from the *previous* reveal can show the wrong picture under the current name, which can also leak the earlier round's character. Found while checking 0.2 in headless Edge. Fix: keep a request counter and ignore any response that isn't the latest.
  - *Done 2026-12-18:* `fetchCharacterImage()` takes a ticket, and only the latest ticket may touch the image. In headless Edge with a controlled fake `fetch`, the bug reproduced before the fix (Patrick Star showed round 1's picture) and both race cases pass after it. Real Wikipedia pictures still load, and the 400-deal baseline is unchanged.

## Phase 1: Engine v2 (the new data model)

Ship rule: don't put this live until Phase 2 has at least 40 categories. Build it on a branch (the user decides on branch, commit, and push).

- [x] **1.1 Data model** in `deck.js`:
  ```js
  const CHARACTERS = {
    "Azula": { from: "Avatar: The Last Airbender" },
    "Thor":  { from: "Thor", u: "Marvel" },          // u = shared world; defaults to `from`
    "Tom":   { from: "Tom and Jerry", wiki: "Tom Cat (Tom and Jerry)" },
    "Sea urchin": { from: "real animal", u: false }, // u: false = no world, pairs with anything
  };
  const CATEGORIES = [
    { id: "princesses", clue: "Both of you are princesses.", kind: "specific",
      members: ["Azula", "Vanellope von Schweetz", /* ... */] },
  ];
  ```
  `CONTEXT_LABELS` folds into `from`, and `SEARCH_OVERRIDES` into `wiki`. An optional `sameUniverseOk: true` exists for rare franchise-level categories.
  - *Done 2026-12-18:* `CHARACTERS` and `CATEGORIES` added below a clearly marked LEGACY section. The legacy `GROUPS` / `CONTEXT_LABELS` / `SEARCH_OVERRIDES` stay until the Phase 2 audit has moved everything over, and `deal()` keeps using them until 1.2. The first content is the 8 gold categories (73 characters), which is 1.5's content; 1.5 gets ticked once the validator passes it.
- [x] **1.2 Selection** in `game.js`. Fully deterministic, no `Math.random`:
  - `s = seed.trim().toLowerCase()`; PRNG = mulberry32 seeded from `hashCode`.
  - Category order = seeded shuffle of the category ids, using `hashCode(s + '#' + cycle)`, where `cycle = floor((round - 1) / n)`. **No clue repeats until the deck is exhausted.**
  - Pair: from `mulberry32(hashCode(s + '|' + round))`, pick `a`, then pick `b` among the members ≠ `a` whose world differs from `a`'s (`u ?? from`, skipped when `u === false`).
  - *Done 2026-12-18:* implemented as specified, and the deck code now covers `mulberry32`, `shuffled`, and `world` too. The new permanent test `tools/test-game.js` ran 24,096 deals over 3 full cycles: deterministic, case and space insensitive, no clue repeats within a cycle, no same-world pairs, and all 325 allowed pairs came up. Headless Edge computes the same 1,260 deals as Node. **This is the commit where seeds start dealing differently from the live game.**
- [x] **1.3 UI.** Always show "from X" under the partner's character. The answering player must know exactly who it is. (Confirmed by the user, 2026-12-18.)
  - *Done 2026-12-18:* `fromLabel()` and `wikiTitle()` live in game.js, shared by the page and tools/deal.js. The label is hidden only when it would repeat the name ("Shrek from Shrek"). The UI no longer reads the legacy `CONTEXT_LABELS` / `SEARCH_OVERRIDES`. Checked in a phone-sized headless Edge screenshot.
- [x] **1.4 `tools/validate.js`.**
  - Errors: duplicate ids; a member missing from `CHARACTERS`; a character with no `from`; a category with < 6 members or < 4 worlds; a clue that doesn't start "Both of you".
  - Warnings: a clue over 8 words; banned filler words (CLUE_GUIDE §3); a character in only one category.
  - Prints the scoreboard metrics.
  - *Done 2026-12-18:* also catches typo'd field names, duplicate clues, and stray spaces. Every rule was checked by running it against a deliberately broken copy of the deck (15 errors and 6 warnings, all correct). `world()` lives in game.js so the validator and the dealer share one rule. `--verbose` lists the characters that are in only one category.
- [x] **1.5 Gold fixtures.** Implement the user's 8 gold categories from the CLUE_GUIDE (≥ 6 members each), so the engine is exercised on real target content.
  - *Done 2026-12-18:* 8 categories with 7–12 members each, 73 characters, 325 dealable pairs, 0 errors. Members left out on purpose because their fit isn't plainly true: SpongeBob (is a sponge an animal?) and anyone whose finger count is uncertain. "Four fingers" should be double-checked against the pictures once 1.6 exists.
- [x] **1.6 `tools/check-images.js`.** Checks each character's Wikipedia thumbnail (generic User-Agent, polite delay) and lists the misses, so we can add `wiki` overrides or accept text-only. Known miss: "Iceman" lands on a disambiguation page and needs `wiki: "Iceman (Marvel Comics)"`. Treat `type: "disambiguation"` as a miss.
  - *Done 2026-12-18:* reports MISSING (not found, disambiguation, no picture) and CHECK (redirected, so the picture may be wrong, e.g. Hiccup → the novel's book cover). Wikipedia rate-limits this client (HTTP 429), so the tool spaces requests, honours `Retry-After`, and caches answers per title in `tools/.cache/` (git-ignored). Raw titles can be passed to try candidates. The deck went from 57 OK / 13 check / 3 missing to **73/73 OK**.
  - Page fix found on the way: the picture frame now appears only once the image has actually loaded (`onload`) and hides on error, so a slow or broken image never shows a broken box. Tested in headless Edge (stale, none, and broken cases, plus a real picture).
  - Rule of thumb for `wiki`: the character's own article first, then a group picture ("List of … characters"), then the film poster. Avoid logos and book covers.

## Phase 2: Migrate the legacy deck, add feedback, go live

For each of the 141 legacy groups, decide **KEEP** (shorten into a category), **MERGE** (its characters join another category), or **DROP** (vibes, giveaway, or relationship clue). Log one line per group in `docs/AUDIT.md` (`legacy clue → decision → category id`) so the user can overrule. Well-known characters from dropped groups still go into `CHARACTERS` to be tagged later.

- [x] **2.1a** Audit legacy groups 1–20 (the first half of the unlabelled block).
  - *Done 2026-12-18:* every group has a row in [AUDIT.md](AUDIT.md). 19 new categories: magic, live underwater, rich, green, vampires, big cats, super strong, pirates, detectives, teachers, changed your name, thieves, ghosts, monsters, toys, puppets, robots, never talk, video games. Princesses gained Cinderella, Snow White, Aurora and Rapunzel.
  - Applied the user's source check (see the decision log). The characters they don't know are gone; Mavis and Billy the Puppet keep vampires and puppets at 6. Their games went where they fit: Ellie, Kratos, Alan Wake, Jesse Faden and GLaDOS in video games, GLaDOS in robots, and Chell and Link in never talk.
  - Two leaks found reading rounds: Mavis would pair with her dad Dracula, and Kratos (son of Zeus in his games) with the Greek gods coming in 2.1b. Both now share a world (`u`) with their family, so they are never paired.
  - Pictures: 222/222 found by `check-images.js` after fixing 23 titles. Characters without their own article use their film's poster, and the Professor uses a photo of Álvaro Morte, who plays him.
  - Scoreboard: 27 categories (5 generic = 19%), 222 characters (33 in 2+), 1,193 pairs, 27/27 clues ≤ 8 words, 121 legacy groups left. Deck code **M3DP**.
- [x] **2.1b** Audit legacy groups 21–40 (the rest of the unlabelled block).
  - *Done 2026-12-18:* every group has a row in [AUDIT.md](AUDIT.md). 15 new categories: gods, cats, never grow old, mice or rats, adopted, lazy, wear gloves, spies, aliens, wear stripes, dogs, henchmen, scientists, babies, bald.
  - Followed the user's source check. American-only picks are out (Mr. Clean, Felix the Cat, the Cat in the Hat, Krypto, Bert, Dorian Gray). He's Wally, not Waldo, and Jack Skellington, Obelix and Charlie Brown fill out stripes. Kratos joins gods and bald.
  - Pictures: 311/311 after fixing 17 titles.
  - Scoreboard: 42 categories (9 generic = 21%), 311 characters (68 in 2+ = 22%), 1,749 pairs, 42/42 clues ≤ 8 words, 101 legacy groups left. Deck code **39ZB**.
  - Reading 42 rounds of "mate cocido" found no giveaways, but characters repeat within a session: Homer Simpson is Player 1 in both R9 (lazy) and R11 (eat a lot). Across 1,000 secret words, 18% of sessions repeat someone in the first 10 rounds. That became **2.6b**.
- [x] **2.5** Update the "How it works" text in index.html: it still says "a short, playfully vague clue". Describe the new style: one short shared trait.
  - *Done 2026-12-18:* the Reveal step now says the clue is "true for both characters (like 'Both of you are giants.')", and a new step says the two characters always come from different movies, shows or games, so players don't waste questions on the partner's franchise. Checked in headless Edge: the text renders and there are no errors.

**Order from here (set 2026-12-18 at the user's request):** 2.1b → 2.6 feedback → 2.6b no repeats → 2.7 go live → 2.8 UI refresh → 2.2 → 2.3 → 2.4a → 2.4b. Feedback comes before going live so the very first real games already record what the players liked. The rest of the migration then follows what that feedback says.

- [x] **2.6 In-game feedback** (the user's top request). After each round, both phones can rate it in one or two taps, so every playtest tells us which clues and characters work.
  - On the reveal screen, under the character, add a small "Rate this round" strip to use once the round is over:
    - **Fun:** 👍 / 😐 / 👎.
    - **Guessing mine was:** too easy / just right / too hard / gave up.
    - **Didn't know them:** the player didn't recognise the character they were shown.
    - **Clue doesn't fit:** the clue isn't plainly true for that character.
  - Save to `localStorage`, one entry per secret word + round + role, so tapping again updates it. Each entry holds the time, the deck code, the secret word, the round, the role, the clue, the character shown, and the ratings.
  - Add "Send feedback (N rounds)" to the setup screen. It uses `navigator.share` where available (WhatsApp, Notes…), otherwise the clipboard, otherwise a text box to select. The text has one line per round, written to be pasted into a chat with Claude or into PLAYTEST.md. Add a "Clear" button with a confirm.
  - Add `tools/feedback.js`, which reads pasted feedback, uses `deal()` to work out each player's own character (the phone never shows it), and summarises by category and by character. Examples: "giants: 3 rounds, all fun, 1 too easy", "didn't know: Hondo Ohnaka ×2". The results go into PLAYTEST.md and from there into the deck.
  - Rules: the page must never show a player their own character, and dealing must never read storage (both are hard rules). The deck code doesn't change, because UI code isn't part of it.
  - *Done 2026-12-18:* the strip, storage, "Send feedback" (share sheet → clipboard → a text box to select from) and `tools/feedback.js` are built as planned, with an optional note field. A headless Edge test passes 18 checks:
    - Ratings save, restore on a second reveal, survive a reload, and stay separate per round and role.
    - Un-rating a round removes it, and Clear empties storage.
    - The export never names the player's own character.
    - A note with quotes and " · " survives the trip.
    - `tools/feedback.js` read that export and worked out both players' own characters. CLAUDE.md and PLAYTEST.md describe the workflow.
- [x] **2.6b No repeated characters in a session.** Moved up from Phase 5: the more categories a character is in, the more often they come back. When dealing round *r*, re-derive the earlier rounds of the same cycle (`deal` stays a pure function of word + round + deck) and prefer members not dealt yet. Fall back to repeats only when a category runs out. Add a test-game rule for it, and measure with 1,000 secret words: today 18% of sessions repeat someone in the first 10 rounds, and the goal is 0%.
  - *Done 2026-12-18:* the new `pickPair()` prefers members not dealt yet this cycle, and `deal()` replays the cycle's earlier rounds to know who that is.
    - Repeats fell from 18% of sessions (in their first 10 rounds) to **0**, even across full 42-round cycles.
    - The first round of every cycle deals exactly what it did before; only the 6.5% of rounds 2–10 that would have repeated someone changed.
    - `test-game.js` has the new rule: run against the old code, it flags 182 of 1,004 sessions.
    - Speed is about 0.03 ms a deal. The browser and Node deal the same 42/42 rounds. Deck code **J8YZ**.
- [x] **2.7 Go live.** 2.1b brings the deck to 42 categories, past the ≥ 40 goal. Read 30 rounds with `deal.js`. Then ask the user to playtest with the feedback buttons and merge `engine-v2` into `main` **only with their OK**. After they play, turn their feedback into PLAYTEST.md notes and deck fixes.
  - *Ready 2026-12-18; waiting for the user's OK to merge.* Read 30 rounds of "empanada" on deck **J8YZ**. No giveaways, every clue is plainly true for both characters, and no character repeats. One guess is flagged under Open questions (Nancy Drew); the feedback buttons will catch others like it.
  - *Live 2026-12-18:* with the user's OK, `main` was fast-forwarded to `engine-v2` (e85599d) and pushed. Checked on darthiss.github.io/forehead-game: deck code **AVFB**, 42 categories, the rating strip is there, and a revealed round shows its picture with no errors. The only failed request is `/favicon.ico`, which the site never had; 2.8 adds one. Next: the user and Cande play, send feedback, and it goes into PLAYTEST.md.
- [x] **2.8 UI refresh: a fresher 2026/27 look** (the user's request: "more contemporary and less boring").
  - First show the user 2–3 directions as real screenshots of the setup and reveal screens, and let them pick before building:
    - **Party game:** bold, saturated colours, chunky rounded cards, big playful type, the clue as a sticker.
    - **Late-night show:** a deep dark background with soft aurora gradients, glassy cards, and a neon accent on the clue.
    - **Trading card:** the partner's character as a collectible card, with the photo full-bleed, "from X" on a ribbon and the clue as the title bar. The card flips over on Reveal.
  - Whichever direction wins:
    - The reveal becomes an event: a card flip or slide-up, and a short vibration where the phone supports it.
    - The photo is the hero, and the clue is big and comes first.
    - "How it works" folds away after the first game, the round stepper gets big +/− buttons, and the feedback strip from 2.6 is restyled to match.
    - Follow the system light/dark mode and `prefers-reduced-motion`. Leave room for the iPhone notch, and set `theme-color` so the browser bar matches.
  - Add a favicon and app icon (the live site 404s on `/favicon.ico`).
  - Constraints: plain CSS, no frameworks and no CDNs. A self-hosted font file in the repo is fine. It must work on mobile Safari and Chrome, and dealing must not change, so the deck code stays the same.
  - *Step 1 done 2026-12-18:* [design/2.8-directions.jpg](design/2.8-directions.jpg) shows today's look next to A, B and C on the real setup and reveal screens (round 8 of "empanada"). The draft stylesheets are next to it: `2.8-theme-a-party.css`, `2.8-theme-b-late-night.css` and `2.8-theme-c-trading-card.css`. They only restyle today's markup. The real build also restructures it (the card flip, the folding "How it works", and so on). Waiting for the user's pick.
  - *Done 2026-12-18:* the user picked **A**, but **always dark**, with **whole photos (no round crop)** and **fewer colours**. Of the three dark palettes in [design/2.8-palettes.jpg](design/2.8-palettes.jpg), they chose **"game show"**: charcoal, cream and red, because the others had too many colours. The page now has:
    - Chunky black outlines, hard shadows and tilted stickers, with the CSS variables at the top of index.html.
    - The cards drop in on Reveal (skipped with reduced motion), and Android phones give a short vibration.
    - Photos shown whole at their own shape, up to 270px tall.
    - "How it works" open on a phone's first visit and folded after a round. The secret-word label is shorter.
    - Room for the iPhone notch, `theme-color`, a favicon (`favicon.svg`) and a home-screen icon (`apple-touch-icon.png`).
    - Tests: the new headless Edge check passes 12/12 (fold, animation, uncropped photo, a portrait photo fitting the card, no failed requests), the feedback test passes 18/18, and the browser and Node still deal the same 42/42 rounds. The deck code is unchanged (AVFB), because only the UI changed.
  - *Live 2026-12-18* with the user's OK: `main` fast-forwarded to abe6700. Checked on the real site: the new look, deck code AVFB, a picture loads, and no failed requests (the favicon 404 is gone).
- [x] **2.2** Audit sitcoms, video games, movies.
  - *Done 2026-12-18:* all 26 groups have a row in [AUDIT.md](AUDIT.md). 13 new categories, each one a plain fact: dads, moms, wear a mask, can fly, grumpy, really fast, the chosen one, rescue a princess, explorers, can turn invisible, survive the apocalypse, work in a restaurant, play the guitar. Hermione joins magic, Chewbacca never talks, Reed Richards is a scientist.
  - Video-game picks stay with what the players know (the SOURCES list plus the games the user added). Aloy, Samus, Geralt, Solid Snake, Nathan Drake, Ezio, Agent 47, Arthur Morgan, Max Payne and the rest are out; the best-known ones are under Open questions. Furiosa, Deadpool and Truman wait for later.
  - Six of the new categories are generic, so generic clues go from 21% to 27% (target ~33%).
  - Pictures: 376/376 after fixing 14 titles. Molly Weasley, Phil and Gloria use photos of the actors who play them; Randall, Frodo, Indiana Jones and Ghostface use their film's poster.
  - Scoreboard: 55 categories (15 generic = 27%), 376 characters (98 in 2+ = 26%), 2,220 pairs, 55/55 clues ≤ 8 words, 75 legacy groups left. Deck code **E6GH**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
  - Not live yet: these categories reach the phones when the user OKs the next merge to `main`.
- [x] **2.3** Audit mascots, animals, actors, musicals.
  - *Done 2026-12-18:* all 27 groups have a row in [AUDIT.md](AUDIT.md). 10 new categories: mascots, have no bones, birds that can't fly, have spikes, have "man" in your name, have been to prison, live underground, painters, played by Johnny Depp, played by Robin Williams. Fantine joins moms.
  - Six of the eight actor groups paired an actor with their own role (Keanu Reeves / Neo), which gives the answer away. The actor idea lives on as "played by" categories, whose members are all roles from different films.
  - Real animals never meet a cartoon of the same animal: there's no real hedgehog next to Sonic, no real penguin next to Mumble and Skipper, no real starfish next to Patrick. "Change color" went to the bank for the same reason (too many chameleons).
  - Pictures: 420/420 after fixing 5 titles. Andy Dufresne and the Elephant Man use their film's poster.
  - Scoreboard: 65 categories (18 generic = 28%), 420 characters (118 in 2+ = 28%), 2,478 pairs, 65/65 clues ≤ 8 words, 48 legacy groups left. Deck code **XQP7**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **2.4a** Audit Argentina and weird internet combos (2.4 was split like 2.1: 48 groups is two batches).
  - *Done 2026-12-18:* all 20 groups have a row in [AUDIT.md](AUDIT.md). 8 new categories: Argentine, play the piano, host a TV show, pop stars, rappers, blue, mythical creatures, from Christmas stories. The Among Us crewmate joins video games.
  - Argentine names are added sparingly, as the user asked: one "Argentine" category, plus two or three Argentines inside broader categories next to international names (Charly and Fito next to Beethoven; Susana and Mirtha next to Krusty and Kermit; Duki next to Eminem).
  - People from the same scene share a world so they never pair: Messi and Maradona, Susana and Mirtha, Lali and Tini, Duki and Trueno, Cerati and Charly. Seeing one would point straight at the other.
  - Pictures: 464/464 after fixing 1 title. Caesar Flickerman uses a photo of Stanley Tucci, who plays him.
  - Scoreboard: 73 categories (19 generic = 26%), 464 characters (132 in 2+ = 28%), 2,740 pairs, 73/73 clues ≤ 8 words, 28 legacy groups left. Deck code **FRNS**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **2.4b** Audit the rest: new batch, Bob's Burgers, more from the film list, more shows and worlds (28 groups).
  - *Done 2026-12-18:* all 28 groups have a row in [AUDIT.md](AUDIT.md). 14 new categories: round, wear glasses, talking objects, were cursed, dinosaurs, can see the future, in high school, writers, kings, have only one eye, dragons, pets, wear a hat, greedy. Héctor joins play the guitar and Jafar joins magic.
  - Left out rather than guessed: Smaug (The Hobbit isn't in the watched list), the Angry Birds, Dino (The Flintstones), Napoleon Dynamite. Cops, pilots, servants, horses and elves went to the bank with what they still need.
  - Pictures: 520/520 after fixing 9 titles. Aragorn and Odin use photos of their actors; King Julien uses the Madagascar poster; Drogon uses the Daenerys photo with a dragon.
  - Scoreboard: 87 categories (24 generic = 28%), 520 characters (161 in 2+ = 31%), 3,081 pairs, 87/87 clues ≤ 8 words, **0 legacy groups left**. Deck code **YZ63**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.

## Phase 3: Category expansion (the main content engine)

Pull from [CATEGORY_BANK.md](CATEGORY_BANK.md), about 10–15 categories per batch. Strike each one through in the bank when it ships. Keep roughly ⅓ generic.

- [x] **3.1** Kinds of being: robots, aliens, vampires, ghosts, gods, giants, real people, dogs, cats, bears, birds, rodents, apes, horses, underwater.
  - *Done 2026-12-18:* Phase 2 had already shipped robots, aliens, vampires, ghosts, gods, giants, dogs, cats, mice or rats and both underwater clues (plus big cats, monsters, toys, puppets, dinosaurs, dragons, pets, mythical creatures, birds that can't fly, talking objects, mascots). 3.1 adds the rest: **real people, bears, birds, monkeys or apes, horses**, plus **insects** and **pigs**.
  - Tagging pass: 29 characters who were in only one category got a second one (Bandit and Santa's Little Helper are dogs, Pennywise, Randall, Nessie and Medusa are monsters, King Louie is a king, Paddington wears a hat, Iago is a henchman...).
  - Kept apart: Donkey Kong is out of monkeys, because King Kong would give him away. No real polar bear next to Ice Bear.
  - Pictures: 558/558 after fixing 6 titles. Marcel uses a photo of a capuchin monkey; Shadowfax uses the Two Towers poster.
  - Scoreboard: 94 categories (24 generic = 26%), 558 characters (214 in 2+ = 38%, up from 32%), 3728 pairs, 94/94 clues ≤ 8 words. Deck code **SPLJ**. Dealing tests pass.
- [x] **3.2** Titles and jobs. *Already shipped:* princesses, kings, healers, teachers, detectives, scientists, thieves, dads, moms, spies, henchmen, pirates, explorers, painters, writers, TV hosts, pop stars, rappers, work in a restaurant, guitar, piano. *Left:* queens, lawyers, cops, soldiers, bosses, orphans, servants, pilots.
  - *Done 2026-12-18:* the eight that were left (**queens, lawyers, cops, soldiers, bosses, orphans, servants, pilots**) plus **princes** and **presidents**, which fit "titles" and have plenty of well-known members.
  - 38 new characters, 22 of them in a second category too: Mitchell, Hopper, Wiggum and Cooper are dads; Padmé is a mom; Elizabeth II, Prince Harry, Cleopatra, Amelia Earhart, the Wright brothers, Lincoln, Obama and JFK are real people; She-Hulk, Captain America and Captain Marvel are super strong; Dobby and the Evil Queen do magic.
  - 21 existing characters who were in only one category got a second one through the new clues, among them Mulan, Forrest Gump, Cinderella, Mowgli, Tarzan, Elsa, Cersei, Simba, the Beast, Teddy Roosevelt, the Boss Baby, Inspector Gadget and Rick Grimes. Vanellope joins really fast.
  - Left out because they aren't plainly true: Luke as an orphan (his father is alive), Frodo as an orphan (the films never say), Snoopy as a pilot (he only imagines it), C-3PO and Igor as servants.
  - Family and similar real people share a world, so they never pair: Elizabeth II and Prince Harry; Lincoln, Obama and JFK ("US history"); Amelia Earhart and the Wright brothers ("aviation history").
  - Pictures: 596/596 after fixing 7 titles. Judy Hopps uses the Zootopia poster, Dobby the Chamber of Secrets poster, and Marge Gunderson the Fargo poster.
  - Scoreboard: 104 categories (24 generic = 23%), 596 characters (257 in 2+ = 43%, up from 38%), 4,282 pairs, 104/104 clues ≤ 8 words. Deck code **KCQU**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds. All ten new clues are jobs and titles, so the generic share dipped; 3.3 (body and look, mostly generic) is next and brings it back up.
- [x] **3.3** Body and look (mostly generic, so it lifts the generic share). *Already shipped:* four fingers, bald, blue, green, glasses, mask, hat, one eye, stripes, gloves, spikes, no bones, round. *Left:* red hair, mustache, beard, cape, scar, missing a body part, extra arms, tail, antennae, pointy ears.
  - *Done 2026-12-18:* all ten, plus **horns**. All eleven are generic, like "four fingers", so generic clues go from 23% to 30%.
  - Built mostly from characters who were in only one category, so **54 of them got a second one**: Gandalf, Dumbledore, Hagrid, Santa, Jesus, Moses, Poseidon, Papa Smurf and Merlin have beards; Tigger, Tom, Jerry, Sylvester, Ariel and Courage have tails; Captain Hook, Hiccup, Odin and Edward Scissorhands are missing a body part; Plankton, Flik and Mantis have antennae; Maleficent and the Minotaur have horns...
  - Only 7 new characters: Doctor Octopus (also a scientist), Shiva (also a god), Spock (also an alien), General Grievous, Kamaji, the Teletubbies and Little Red Riding Hood.
  - Reading rounds found a new kind of giveaway: **Scar** under "have a scar" and **Blackbeard** under "have a beard". The clue word is their name, so it's the first guess. Both are out of those clues (Scar has a tail instead), and the CLUE_GUIDE checklist now has a rule for it.
  - Kept apart: Ronald McDonald has red hair but Wendy doesn't join him (rival mascots). Real animals stay out of "tail"; the only real one is the snail in "antennae", which has no cartoon snail next to it.
  - Pictures: 603/603, none needed fixing.
  - Scoreboard: 115 categories (35 generic = 30%), 603 characters (314 in 2+ = **52%**, up from 43%), 4,782 pairs, 115/115 clues ≤ 8 words. Deck code **MCD8**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **3.4** Powers and story events. *Already shipped:* fly, invisible, super strong, magic, prison, cursed, see the future, never grow old, changed name, adopted, survive the apocalypse, chosen one, rescue a princess, live underground. *Left:* turned into an animal, came back from the dead, frozen for years, been to space, twin, London, New York, castle, move things with your mind.
  - *Done 2026-12-18:* all nine. Two clues changed wording:
    - "Frozen for years" became **"Both of you were frozen."**, which is plainly true for all its members: Captain America, Han Solo, Austin Powers, Dr. Evil, Jack Torrance and a woolly mammoth. Anna stays out because her film is called Frozen.
    - "Can move things with your mind" was 9 words, so it shipped as **"Both of you move things with your mind."**
  - Built mostly from one-category characters, so **29 of them got a second one**: Sherlock, Mary Poppins and James Bond live in London; Monica, Ross, Marshall, Miranda and Gatsby in New York; Howl, Mavis, Bean, King Candy and Joffrey in castles; Aslan and Dark Phoenix came back from the dead; Leia, Phoebe and Sheldon have a twin; Rocky, Ryland Grace, Marvin and the Man in the Moon have been to space.
  - 11 new characters, 8 of them in a second category too: Kuzco (rich), Sparky (dogs), Imhotep (cursed, bald), Neil Armstrong (real people), Fred Weasley and Hallie (red hair), Tweedledum (round), Eleven (bald). Laika was left out: a real dog can't join "dogs" next to the cartoon dogs.
  - Left out because they aren't plainly true: Harry Potter and Superman (came back from the dead), Buzz Lightyear (the toy never went to space).
  - Pictures: 612/612 after fixing 1 title (Fred Weasley uses a photo of the Phelps twins).
  - Scoreboard: 124 categories (35 generic = 28%), 612 characters (350 in 2+ = **57%**, up from 52%), 5,131 pairs, 124/124 clues ≤ 8 words. Deck code **QXLD**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **3.5** Habits. *Already shipped:* eat a lot, disguises, never talk, grumpy, lazy, greedy, really fast. *Left:* clumsy, clean a lot.
  - *Done 2026-12-18:* **clumsy** and **clean a lot**, plus two more plain habits: **talk to animals** and **get scared easily**. All four are generic, so generic clues go from 28% to 30%.
  - 8 one-category characters got a second one, among them the Cowardly Lion, Piglet, Marlin and Chicken Little (scared easily), Snow White and Dora (talk to animals), Goofy and Bella Swan (clumsy).
  - 3 new characters: Mr. Bean (also lives in London), Doctor Dolittle (also a healer) and Jar Jar Binks.
  - Pictures: 615/615, none needed fixing.
  - Scoreboard: 128 categories (39 generic = 30%), 615 characters (360 in 2+ = **59%**, up from 57%), 5,237 pairs, 128/128 clues ≤ 8 words. Deck code **RSYP**. Dealing tests pass.
- [x] **3.6** Meta. *Already shipped:* DreamWorks, video games, played by Johnny Depp, played by Robin Williams, Argentine, Christmas, "man" in your name. *Left:* Pixar, Ghibli, stop-motion, more "played by" (Tom Hanks...), Greek myth, Bible. Musicals need care: half the deck sings.
  - *Done 2026-12-18:* **Pixar, Studio Ghibli, stop-motion, Greek mythology, the Bible, played by Steve Carell, played by Morgan Freeman.**
  - Greek mythology and the Bible are a single world each, so they use `sameUniverseOk` (the first categories to need it). Pairs that would give each other away are left out: no David next to Goliath, no Adam next to Eve.
  - "Played by": only actors with **6+ roles in the players' own Letterboxd list** qualify. Steve Carell (Gru, Michael Scott, Evan Baxter, Cal Weaver, Frank, Hammy) and Morgan Freeman (God, Red, Lucius Fox, Somerset, Vitruvius, Thaddeus Bradley) do. Tom Hanks, DiCaprio and Ryan Gosling stop at 5, so they wait in the bank.
  - Musicals are left out: most Disney films are musicals too, so "from a musical" can't be answered with confidence.
  - 21 one-category characters got a second one (Totoro, San, Ponyo, Haku, Kamaji, Sophie, Lightning McQueen, Miguel, Joe Gardner, Russell, Anger, Mr. Fox, Victor Van Dort, Goliath, Samson, Noah, King Midas, Michael Scott, God...). 14 new characters, 9 of them in a second category too: Chihiro (changed name), Coraline (blue), Kubo (one eye), Evan Baxter and Vitruvius (beard), Cal Weaver (dads), Hammy (really fast), Red (prison), Detective Somerset (detectives).
  - Pictures: 629/629 after fixing 1 title.
  - Repeats: with 135 categories a cycle is 135 rounds. No session repeats a character in its first 60 rounds; the first repeat comes around round 120, as before.
  - Scoreboard: 135 categories (39 generic = 29%), 629 characters (390 in 2+ = **62%**, up from 59%), 5,583 pairs, 135/135 clues ≤ 8 words. Deck code **HTJX**. Dealing tests pass.
  - **Phase 3 is done.** Next is Phase 4 (coverage pass by source), whose first job is the same weak number: characters in 2+ categories, 62% against a target of 80%.

## Phase 4: Coverage pass by source

Walk [SOURCES.md](SOURCES.md) title by title. For each show or film the players love, are its main characters in the deck, in at least 2 categories? Fill the gaps by adding members to existing categories first, and new categories second.

- [ ] **4.1** TV: animation and cartoons.
- [ ] **4.2** TV: sitcoms and live-action dramas.
- [ ] **4.3** TV: Marvel and Star Wars series (watch the same-world rule).
- [ ] **4.4** Movies: Pixar, Disney, DreamWorks, Illumination, Sony, Ghibli, stop-motion.
- [ ] **4.5** Movies: franchises, musicals, horror, comedies, classics.
- [ ] **4.6** Beyond the lists: childhood TV, video games, mascots, myth, religion, real animals.
- [ ] **4.7** Argentina and LatAm: Argentine folklore and pop culture are approved (see SOURCES). Add them sparingly and let playtests decide which ones land.

## Phase 5: Gameplay and fun features (ideas; prioritise with the user)

The user asked for 5.1 and 5.2 on 2026-12-18, and they come next (see the order at the top). Ship both before the next merge to `main`: once every game starts at round 1, a reused secret word deals the same rounds again, so the dice is what keeps each game fresh.

- [x] **5.1 Game controls: EXIT, NEXT ROUND and a round counter** (the user's request).
  - Setup loses the − Round N + stepper. Every game starts at round 1, and the Reveal button starts it.
  - The game screen shows a **round counter** ("Round 3") above the clue.
  - The "Back / New round" button becomes two buttons:
    - **NEXT ROUND** deals round + 1 on the same screen (same drop-in animation and vibration) and resets the rating strip for the new round.
    - **EXIT** ends the game and returns to the main menu. It needs a second tap ("Tap again to end the game") because, with no stepper, an accidental exit loses the round number for good.
  - Safety nets, because two phones must stay on the same round:
    - A small "back a round" text link under the buttons, for when one phone taps NEXT ROUND twice by mistake. The counter makes the mismatch easy to spot ("Are you on 4 too?").
    - Keep the current game (secret word, round, role) in `localStorage` while it's running, so a reload resumes it. Mobile Safari often reloads a tab after you switch to WhatsApp and back. EXIT clears it.
  - Update "How it works", which still tells players to set the round number.
  - Rules: UI only. Dealing never reads storage, the deck code stays the same, and a player still never sees their own character.
  - *Done when:* in headless Edge, start → next ×3 → back → next shows rounds 1, 2, 3, 4, 3, 4 with the same deals as `tools/deal.js`. A reload mid-game resumes at the same round, EXIT needs two taps and clears the saved game, the setup screen has no stepper, ratings attach to the right round, and there are no page errors.
  - *Done 2026-12-18:* built as planned. Setup's button says **Start game**. The game screen has a red "Round N" badge above the clue and **Exit | Next round** at the bottom, under the rating strip, with Next round the bigger button. The first tap on Exit turns it red ("Exit?") with "Tap Exit again to end this game." for 3 seconds. Under the buttons, "One phone went ahead? Back to round N" undoes an extra tap. Each new round drops in with the same animation and vibration.
    - Exit clears the secret word too, so the next game starts with a fresh one.
    - A saved game resumes after a reload for up to 12 hours; an older or broken one is dropped.
    - "How it works" now explains Next round and Exit.
    - A headless Edge check passes 27/27: the round sequence and every deal match `deal()` in Node; reload resumes round 4 with its word, role and rating; Exit's two taps and 3-second reset work; old, broken and invalid saved games are dropped; there are no page errors. Deck code unchanged (**SPLJ**), and the dealing tests still pass.
- [x] **5.2 Secret-word dice** (the user's request).
  - A 🎲 button next to the secret-word field fills in a random word that is easy to say aloud and type on a phone. Two short, plain words (`purple taco`, `brave llama`) from fixed lists of about 60 each give about 3,600 different words. Players can still type their own word or roll again.
  - `Math.random` is fine here. It only picks the word, and both phones then deal from the word they typed, so dealing stays deterministic.
  - Easy to pass to the other phone:
    - A **Share** button sends "Secret word: purple taco" plus a link to the game with the word filled in (`?w=purple+taco`), using the share sheet (WhatsApp) where there is one and the clipboard otherwise.
    - Opening that link fills the secret word on the other phone. Each player still picks their own role.
  - Fresh games: the setup screen remembers the words already played on this phone and says "You've played this word before" next to a reused one, as a hint to roll a new one.
  - Rules: UI only, same as 5.1. The word lists avoid words that could look like clues or characters ("princess", "dragon").
  - *Done when:* in headless Edge, the dice fills the field and gives different words on repeated rolls; a `?w=` link fills it in on a fresh profile; Share produces the right text; the "played before" hint appears only for a used word; and there are no page errors.
  - *Done 2026-12-18:* a cream dice button (drawn in the three colours, no emoji) sits next to the secret-word field and spins when tapped. It picks from 71 adjectives × 76 nouns (5,396 words such as "dizzy mitten" or "spicy taco"), never the word already in the field, and avoids words played on this phone.
    - Thirteen first-draft words were dropped because they appear in the deck's clues or names (peach, peanut, rocket, boot, brave, little…).
    - **Send it to your partner** appears once there's a word. It shares "Forehead game. Secret word: spicy taco" plus a `?w=spicy+taco` link (the share sheet, else the clipboard, else the word to say).
    - Opening the link fills in the word, says "Filled in from your partner's link", and removes `?w=` from the address. If a saved game has the same word it resumes; a different word drops the old game.
    - The word is now normalised to lowercase, trimmed, with single spaces, so "  Spicy   Taco " plays the same game as "spicy taco". This only matters for words with double spaces, and only in the page, so the deck code stays **SPLJ**.
    - Words played on this phone (up to 300) trigger "You've played "…" before (up to round N), so it would deal the same rounds."
    - A headless Edge check passes 22/22: the dice's word shapes and variety, deals matching `deal()` for rolled, messy and linked words, the played-before warning, all three share paths, the link cases (new word, same word resumes, an overlong `?w=` ignored), the 300-word cap, and no page errors. The 5.1 check still passes 27/27.
- [x] ~~Don't deal the same character twice in a session~~: moved up to **2.6b** (2026-12-18), after reading 2.1b rounds.
- [ ] Difficulty toggle: generic / specific / mixed.
- [ ] "Reveal mine" button after giving up (with a confirm tap).
- [x] ~~Quick in-game feedback~~: moved up to **2.6** at the user's request (2026-12-18).
- [x] ~~UI redesign~~: added as **2.8** at the user's request (2026-12-18).
- [ ] Better image fallback (initials or emoji) plus a manual `img` override.
- [ ] Spanish UI and clues, if wanted.
- [ ] Offline / PWA so it works with no signal.
- [ ] 3+ players (everyone sees everyone else's character; one shared clue). This is a bigger redesign.

## Phase 6: Trickier rounds (from the first v2.0 playtest)

The first v2.0 playtest ([PLAYTEST](PLAYTEST.md), 2026-12-18) liked the short clues and the variety, but found some rounds "a little obvious", without "mischief or trickiness". Every character rated too easy was famous *for* the clue (Stitch under adopted, Marcel under monkeys, Mr. Incredible under mask). [CLUE_GUIDE §9](CLUE_GUIDE.md) now sorts members into **headliners** (the clue is what they're famous for), **fair** members and **curveballs** (famous characters for whom the clue is true but unexpected: Superman was adopted, Woody has no bones). This phase walks the whole deck with that rule, in the same groups as Phase 3.

For every batch:
- Each category ends with at most ⅓ headliners and at least ⅓ curveballs, and still ≥ 6 members in ≥ 4 worlds. Prefer curveballs already in the deck (that's how the 2+ categories number grows). Retire a clue whose pool can't hold curveballs.
- Every curveball must be plainly true (CLUE_GUIDE §6). If the partner would say "wait, really?", leave it out.
- The done note gets a short table: category, headliners out, curveballs in.
- validate shows 0 errors, test-game passes, and the changed clues are read in `deal.js` rounds.
- Split a batch if it would touch more than about 30 characters.
- Don't tag a character who is already in 6 or more categories (Darth Vader, Sonic, Po, Superman, Mario). Within a cycle they're usually dealt before a clue comes round, so a new tag on them is rarely seen, and it makes their pairs in big clues rarer still (see 6.7).

- [x] **6.1 Playtest fixes and the rule.** The four clues the players rated, plus CLUE_GUIDE §9 and its checklist line.
  - *Done 2026-12-18:*

    | Clue | Out (headliners) | In (curveballs) |
    |---|---|---|
    | were adopted | Stitch, Stuart Little (adoption is their whole story), Luke (Leia is the better-known adoption, and both are Star Wars) | Princess Leia, Eleven (Hopper adopts her), Kristoff (raised by the trolls) |
    | wear a mask | Batman, Spider-Man, Mr. Incredible (a mask pointed straight at superheroes) | Hannibal Lecter, Catwoman, Tokyo (Money Heist), the Foot Soldiers |
    | have no bones | Earthworm, Sea urchin (a biology quiz; and an urchin's shell makes "no bones" debatable) | Olaf, Slimer, Woody |
    | are monkeys or apes | **retired** (😐 from both phones) | Abu joins thieves, the Flying Monkeys join can fly. Rafiki fitted nothing else and is out for now; Marcel stays a pet, King Louie a king, King Kong a giant. |

  - Kristoff also talks to animals (Sven), and Tokyo is also a thief, so the new characters all but Olaf start in 2 categories.
  - Pictures: 631/631 (Olaf, Kristoff and Tokyo use their own Wikipedia pages).
  - Scoreboard: 134 categories (39 generic = 29%), 631 characters (390 in 2+ = 62%), 5,629 pairs, 134/134 clues ≤ 8 words. Deck code **CZ52**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **6.2 Animals** (15): underwater animals, live underwater, big cats, cats, dogs, mice or rats, bears, birds, birds that can't fly, horses, insects, pigs, dinosaurs, dragons, pets.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | animals that live underwater | Nemo, Dory (headliners); the real Octopus, which broke the same-animal rule next to Hank and Squidward | Mr. Krabs |
    | live underwater | SpongeBob ("who lives in a pineapple under the sea?"), Dory, Squidward (too many from SpongeBob) | Poseidon, Plankton, the Loch Ness Monster |
    | big cats | Simba | Diego (Ice Age) |
    | cats | Garfield; the Cheshire Cat and Hello Kitty (named after the clue; and Sanrio says Hello Kitty isn't a cat) | the Catbus, Meowth |
    | dogs | Scooby-Doo, Snoopy, Odie | Cerberus |
    | mice or rats | Mickey Mouse (named after the clue), Remy | Detective Pikachu (a mouse Pokémon), Scabbers |
    | bears | Ice Bear (named after the clue) | Teddy (Mr. Bean's) |
    | birds | — | Scrooge McDuck (you think "rich", not "bird") |
    | horses | BoJack Horseman (named after the clue) | the Trojan Horse |
    | insects | Jiminy Cricket (a headliner; moves to wear a hat) | the cockroach from WALL-E |
    | are pigs | **retired**: Porky Pig, Miss Piggy, Piglet and Spider-Pig are all named after pigs, and Pumbaa is a warthog | — |

  - **New generic clue, `Both of you wear no pants.`**: Donald Duck, Winnie the Pooh, Porky Pig, Squidward, Paddington, Sonic, Bugs Bunny. It's the same kind of surprise as Woody under no bones. Donald and Pooh are its headliners; the rest are curveballs.
  - **Kept as they were:** birds that can't fly (the twist is already in the clue: Kevin, the kiwi), dinosaurs (Rex, Yoshi and Reptar are already curveballs), dragons (Haku, Mushu) and pets (mostly curveballs: Perry, Pascal, Heihei, Gary). Animals called only by their species (Dog in *Robot Dreams*, the Cat in *Flow*, Dragon in *Shrek*) stay: nobody guesses them first, so the name doesn't give them away.
  - **Second homes and curveballs elsewhere:** Zazu is a servant, Skipper a spy, Rajah and Azrael are pets, Shadowfax and the ostrich are really fast, Snoopy, Odie and Bullseye never talk, Drogon flies, Shrek's Dragon is a mom, Hello Kitty is a mascot, Jiminy wears a hat, Slinky and Teddy are toys, Hamm is a talking object, Meowth is a thief, Cerberus is a monster, Scabbers was turned into an animal, and the WALL-E cockroach survives the apocalypse. Scrooge McDuck now shares Donald's world (`u: "Disney cartoons"`), because they're family. Ice Bear fitted nothing else and is out.
  - Pictures: 638/638. Scabbers uses the *Prisoner of Azkaban* poster, Diego the *Ice Age* poster, Teddy the Mr. Bean photo, and the cockroach the *WALL-E* page.
  - Scoreboard: 134 categories (40 generic = 30%), 638 characters (396 in 2+ = 62%, up from 390), 5,796 pairs, 134/134 clues ≤ 8 words. Deck code **U4ZZ**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **6.3 Other kinds of being** (14): vampires, ghosts, monsters, robots, aliens, gods, giants, toys, puppets, mythical creatures, talking objects, babies, real people, mascots.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | ghosts | — | Blinky, Pinky, Inky and Clyde (the Pac-Man ghosts, named so the card doesn't say "ghosts") |
    | monsters | Frankenstein's Monster and the Loch Ness Monster (named after the clue); Sulley and Mike (headliners, and four of the fifteen were from Monsters, Inc.) | — |
    | robots | — | TARS (Interstellar) |
    | gods | God (named after the clue: "am I God?" is the first guess) | — |
    | giants | The Iron Giant (named after the clue) | — |
    | toys | Woody, Hamm, the Green Army Men, Slinky (six of eleven were from Toy Story, the first place anyone looks) | the Nutcracker |
    | puppets | Kermit (the headliner) | Ziggy (LazyTown) |
    | mythical creatures | — | Ariel (a mermaid), the Genie, Shrek (an ogre), Tinker Bell (a fairy) |
    | talking objects | — | Lightning McQueen (a talking car) |
    | babies | The Boss Baby (named after the clue) | Dumbo |
    | real people | — | Frank Abagnale, Robbie Williams (a CGI chimp in *Better Man*) |
    | mascots | — | Mario (Nintendo's), Sonic (Sega's) |

  - **Kept as they were:** vampires (Dracula and Edward are the only headliners, at the ⅓ cap) and aliens (already led by curveballs: Superman, Groot, Grogu).
  - **Curveballs for one-category characters:** Topo Gigio is a mouse, Tommy Pickles is bald, Pinocchio came back from the dead, the Lobizón was turned into an animal, Fezzik is super strong, Casper turns invisible, Annabelle is cursed, Wendy has red hair, Maggie Simpson and the Pac-Man ghosts never talk, and TARS has been to space.
  - Seen while reading rounds: within a cycle, characters in many categories are often dealt before a clue comes round, so the no-repeat rule hands that clue its one-category members more often (the Kraken and Bigfoot for mythical creatures). This is the rule working as designed; it's another reason to give every curveball a second home.
  - Pictures: 641/641. TARS uses the *Interstellar* poster, Ziggy the *LazyTown* page, and the ghosts the *Pac-Man* page.
  - Scoreboard: 134 categories (40 generic = 30%), 641 characters (404 in 2+ = 63%, up from 396), 5,973 pairs, 134/134 clues ≤ 8 words. Deck code **TLFA**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **6.4 Titles and roles** (14): princesses, princes, queens, kings, presidents, bosses, servants, henchmen, orphans, dads, moms, the chosen one, in high school, rich.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | princesses | Cinderella, Snow White, Aurora (with Jasmine, Rapunzel, Tiana and Merida, 7 of 16 were the classic Disney line-up; four stay) | Princess Diana |
    | queens | Elsa (the first queen any kid names) | the White Witch (she rules Narnia) |
    | bosses | The Boss Baby (named after the clue; moves to DreamWorks) | Nick Fury (he runs S.H.I.E.L.D.) |
    | orphans | Harry Potter, Batman | Elsa, Voldemort (raised in an orphanage), Hiro Hamada, Lewis |
    | dads | Homer Simpson | — |
    | the chosen one | — | Darth Vader (Anakin is the one in the prophecy) |
    | in high school | — | Marty McFly, Danny Phantom |
    | rich | Scrooge McDuck, Batman, Mr. Burns (5 of 9 were famous for being rich) | Messi, Taylor Swift |

  - **Kept as they were:** princes (already led by curveballs: Zuko, Hans, the Beast, Simba, Prince Harry), kings (Bowser, the Burger King, King Candy, Scar), servants (the Genie, Zazu, Cinderella), henchmen (Iago, the Flying Monkeys), moms (Mrs. Potts, Shrek's Dragon, Cersei, Padmé). **Presidents** is thin: Lincoln, Obama and JFK share one world, so a round has at most one of them, and the other three (Teddy Roosevelt, President Snow, President Business) are curveballs; there was no seventh that the players surely know. *The Godfather* isn't in SOURCES, so no Don Corleone for bosses.
  - Pictures: 643/643. Diana and the White Witch use their own pages.
  - Scoreboard: 134 categories (40 generic = 30%), 643 characters (410 in 2+ = 64%, up from 404), 6,010 pairs, 134/134 clues ≤ 8 words. Deck code **P7UJ**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **6.5 Jobs** (20): healers, teachers, detectives, scientists, lawyers, cops, soldiers, pilots, spies, thieves, pirates, explorers, painters, writers, TV hosts, pop stars, rappers, work in a restaurant, play the guitar, play the piano.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | teachers | Dumbledore (the headmaster is the first guess) | Professor X (he runs a school), Professor Trelawney |
    | detectives | Detective Pikachu (named after the clue) | Velma |
    | scientists | Dexter, Rick Sanchez (with Jimmy Neutron, Doc Brown and Frankenstein, the boy geniuses and mad scientists were half the list) | Hulk (Bruce Banner) |
    | soldiers | The Foot Soldiers (named after the clue) | Odysseus |
    | pilots | — | Snoopy (the Flying Ace) |
    | pirates | Jack Sparrow | Mr. Smee, Westley (the Dread Pirate Roberts, renamed to his real name so the card doesn't say "pirate") |
    | explorers | Dora ("Dora the Explorer" is the first guess) | — |
    | painters | Leonardo da Vinci, Frida Kahlo (four of seven were the world's most famous painters) | Squidward |
    | pop stars | Michael Jackson | — |
    | work in a restaurant | SpongeBob, Remy | Sebastian (*La La Land*: he plays piano in one) |

  - **Second homes:** Westley wears a mask (the Man in Black), SpongeBob has four fingers.
  - **Kept as they were:** healers (the gold clue: Jesus, Katara, Rapunzel, Doctor Strange), lawyers (She-Hulk, Daredevil, Marshall), cops (Rick Grimes, Chief Hopper), spies (Perry, Skipper), thieves (Gru, Abu, Meowth, Tokyo), writers, TV hosts (Kermit, Caesar Flickerman), rappers (Alexander Hamilton), guitar (Phoebe, Marty McFly) and piano (Schroeder, Joe Gardner, Sebastian). Detective Somerset keeps his title: nobody guesses him first, so it isn't a giveaway.
  - **Still headliner-heavy:** painters (Bob Ross, van Gogh and Picasso against three curveballs) and pilots (Han Solo, Amelia Earhart and the Wright brothers against Snoopy, Cooper and Captain Marvel). Both are narrow jobs, and the players don't know other famous members for sure. If playtests mark them "too easy", retire them.
  - Scoreboard: 134 categories (40 generic = 30%), 643 characters (412 in 2+ = 64%, up from 410), 5,998 pairs, 134/134 clues ≤ 8 words. Deck code **J8VV**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds. Pictures 643/643.
- [x] **6.6 Body and look** (22 generic): four fingers, green, blue, bald, glasses, hat, gloves, stripes, spikes, round, one eye, red hair, mustache, beard, cape, scar, missing a body part, more than two arms, tail, antennae, pointy ears, horns.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | green | Shrek (the first green character anyone names), the Green M&M (named after the clue) | the Statue of Liberty, Frankenstein's Monster |
    | blue | Bluey (named after the clue) | — |
    | wear glasses | Harry Potter | — |
    | wear a hat | the Mad Hatter (named after the clue; he fitted nothing else, so he's out of the deck), Indiana Jones, Woody | — |
    | wear stripes | Wally | Maradona (the Argentina shirt) |
    | have spikes | — | the Statue of Liberty (her crown) |
    | live in New York (6.7's clue, tagged early) | — | the Statue of Liberty |

  - **Kept as they were:** the other 16 already lean on curveballs, as the backlog expected (Bob the Builder and SpongeBob have four fingers, Eleven and Tommy Pickles are bald, Colonel Sanders wears glasses, Freddy Krueger wears a hat, the Minions wear gloves, BB-8 and the Man in the Moon are round, Prince Harry and Chucky have red hair, Iron Man and Mr. Potato Head have a mustache, Little Red Riding Hood wears a cape, Dr. Evil has a scar, van Gogh and Toothless are missing a body part, Ariel has a tail, the Teletubbies have antennae, Batman has pointy ears, Mike Wazowski has horns).
  - Scoreboard: 134 categories (40 generic = 30%), 643 characters (414 in 2+ = 64%, up from 412), 5,958 pairs, 134/134 clues ≤ 8 words. Deck code **U92V**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds. Pictures 643/643.
- [x] **6.7 Powers and story events** (21): magic, super strong, fly, invisible, move things with your mind, see the future, never grow old, changed name, cursed, turned into an animal, back from the dead, frozen, been to space, twin, London, New York, castle, live underground, survive the apocalypse, rescue a princess, been to prison.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | can do magic | Harry Potter (the first wizard anyone names) | — |
    | can fly | the Flying Monkeys (named after the clue: my slip in 6.1) | — |
    | super strong | — | Wreck-It Ralph |
    | never grow old | — | Maggie Simpson (a baby since 1989) |
    | changed your name | — | Pope Francis (Jorge Bergoglio) |
    | have been to prison | — | Elsa (Hans locks her in a cell) |
    | missing a body part | — | Frodo (his finger) |
    | came back from the dead | — | Winifred Sanderson (Hocus Pocus) |
    | turned into an animal | — | Sirius Black |

  - **Kept as they were:** the other 14 already lean on curveballs (Randall turns invisible, Yoda and Darth Vader move things with their minds, Doctor Strange sees the future, Davy Jones and Legolas never grow old, Annabelle is cursed, Pinocchio came back from the dead, Jack Torrance and the woolly mammoth were frozen, Phoebe and Sheldon have a twin, Mary Poppins lives in London, Splinter and the Statue of Liberty in New York, Dumbledore in a castle, Noah and the WALL-E cockroach survive the apocalypse, Loki has been to prison).
  - **A dealing test failed once and was fixed by trimming overloaded characters.** The "every pair can be dealt" check samples 3,012 sessions, and Frank Abagnale · Pope Francis (real people) never came up: both are in several categories, so the no-repeat rule rarely has them both fresh when that clue comes round. Frank Abagnale came out of real people (he's still in 4 categories) and Sonic out of mascots (still in 6). The rarest pairs now come up once or twice in 3,012 sessions (Solid Snake · Sonic, Kratos · Yoshi in video games), so a later batch can trip this check by chance. That's the reason for the "6 or more categories" rule above; making the check itself sturdier would be a tools change for its own session.
  - Scoreboard: 134 categories (40 generic = 30%), 643 characters (416 in 2+ = 65%, up from 414), 5,953 pairs, 134/134 clues ≤ 8 words. Deck code **HWQE**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds.
- [x] **6.8 Habits and meta** (25): eat a lot, disguises, never talk, lazy, grumpy, greedy, really fast, clumsy, clean a lot, talk to animals, scared easily; then a quick read of the meta clues.
  - *Done 2026-12-18:*

    | Clue | Out | In |
    |---|---|---|
    | eat a lot | Homer, Garfield | Obelix, Slimer |
    | grumpy | Grumpy (named after the clue; moves to beard) | — |
    | greedy | Scrooge McDuck, Mr. Burns (four of six were the famous misers) | Abu, Augustus Gloop |
    | really fast | Sonic, Lightning McQueen; Speedy Gonzales (named after the clue) | — |
    | clumsy | Po (in 6 categories) | Olaf, Phil Dunphy |
    | scared easily | the Cowardly Lion (named after the clue), Scooby-Doo | — |
    | from DreamWorks | Shrek (the studio's flagship) | — |
    | from video games | Mario (the flagship) | — |

  - **Second homes:** Grumpy has a beard, Chewbacca has been to space, Veruca Salt is rich, Jinx is blue (her hair, as with Coraline), and Rudolph flies.
  - **Kept as they were:** disguises (the gold clue), never talk, lazy, clean a lot, talk to animals, and the other meta clues (Pixar, Ghibli, stop-motion, Greek myth, Bible, Argentine, Christmas, "man" in your name, the four "played by"), whose members are mismatched by nature. **Really fast** still leans on headliners (Road Runner, Dash, Usain Bolt, the cheetah) against Forrest Gump, Vanellope, Hammy, Shadowfax and the ostrich; watch it in playtests.
  - Scoreboard: 134 categories (40 generic = 30%), 643 characters (419 in 2+ = 65%, up from 416), 5,940 pairs, 134/134 clues ≤ 8 words. Deck code **8XV6**. Dealing tests pass with 0/1004 sessions repeating someone in the first 10 rounds. Pictures 643/643.
  - **The deck pass is done.** Across 6.1–6.8, 84 memberships came out of existing clues (headliners and names that give the clue away) and 120 went in (curveballs and second homes). Two species clues were retired, and one generic clue was added. There are 18 new characters; Rafiki, Ice Bear and the Mad Hatter are out, and the Dread Pirate Roberts is now Westley. Characters in 2+ categories went from 62% to 65%. What's left in Phase 6 is 6.9, which needs the user's pick, and a playtest of the new deck.
- [ ] **6.9 A game twist for mischief** (needs the user's pick; UI or engine work, so its own session). Ideas:
  - **Mystery round:** about one round in five shows no clue ("Mystery round: no clue this time"), picked from word + round so both phones agree. You work from the partner's card and your questions alone. A small change in game.js (and the deck code).
  - **One lie each:** once per game, each player may answer one question with a lie, and must own up when the round ends. A rule in "How it works" plus an "I used my lie" tap; dealing doesn't change.
  - **Question count:** a tap counter for the questions you ask and a "got it in N" result per round, lower is better, like golf. A competitive edge, and the ratings could record it.
  - **Two clues, one true:** the card shows two clues and only one is true for both of you, so you also have to work out which. The hardest to get right: the false clue must be plainly false for both characters, and the deck only records who *is* in a category, not who isn't.

---

## Open questions (for the user)

- **"Played by" roles (3.6):** do you remember that **Morgan Freeman** is Thaddeus Bradley in *Now You See Me* and Vitruvius in *The Lego Movie*, and that **Steve Carell** is Frank in *Little Miss Sunshine* and Hammy in *Over the Hedge*? Voice roles count, but if you watch them dubbed you may not know. Any you don't know can be swapped or dropped.

- **Sallie Gardner (horses):** she's the racehorse in *Sallie Gardner at a Gallop* (1878), which is on your Letterboxd list. "Horses" is a small clue, so she comes up in most of its rounds. Do you both know her? If not, she goes, and horses needs another member (Epona from Zelda? Khan from Mulan?).

Add "does the player know X?" doubts here as they come up.

## Decision log

- **2026-12-19:** The user OK'd putting 6.2–6.8 live: `main` fast-forwarded to `engine-v2` (deck **8XV6**, checked on the live site). The rest of the backlog (6.9, Phase 4) continues in the next session.
- **2026-12-18:** The user loved the 6.1 curveballs ("no bones → Woody from Toy Story. That's the style I want to see more often") and OK'd putting 6.1 live (deck CZ52, checked on the live site). Phase 6 goes on with 6.2.
- **2026-12-18:** First playtest of v2.0 (4 rounds): "way better than before, more diversity", but some rounds were "a little obvious" and lacked "mischief or trickiness". The cause: the too-easy characters are famous *for* the clue. New **Phase 6, Trickier rounds**, goes ahead of Phase 4: CLUE_GUIDE §9 (headliners, fair, curveballs), 6.1 fixes the four rated clues and retires monkeys or apes, and 6.2–6.8 walk the rest of the deck. A game twist (6.9) waits for the user to pick one.
- **2026-12-18:** The user OK'd putting 3.5 and 3.6 live and asked for a release: `main` is tagged **v2.0** (deck HTJX). Phase 4 waits until the user picks it up again.
- **2026-12-18:** The user OK'd merging 3.4 into `main` (deck QXLD, checked live) and asked for 3.5 and 3.6. Phase 3 is finished on `engine-v2`.
- **2026-12-18:** The user asked to **remove Star Trek**: Data (robots) and Spock (aliens, pointy ears) are out, and Star Trek is under "Not known" in SOURCES. Then they OK'd merging `engine-v2` (3.1–3.3, 5.1, 5.2) into `main`.
- **2026-12-18:** The user asked for in-game **EXIT / NEXT ROUND** buttons with a round counter (removing the round stepper from setup) and a **secret-word dice** that is easy to share with the other phone. Both are in Phase 5 as 5.1 and 5.2, ahead of 3.2, because they change every game and touch only the UI.
- **2026-12-18:** The user answered the open questions. **Not known:** Geralt, Arthur Morgan, Samus, Coco the Monkey (now under "Not known" in SOURCES). The rest of both lists counts as known, so Yoshi (eat a lot, dinosaurs), Nathan Drake (explorers), Solid Snake (spies), Ezio, Agent 47 (bald), Colonel Sanders (glasses), the Burger King (kings), Wendy and Chester Cheetah (big cats) joined the deck, all of them in video games or mascots too. Then the user OK'd merging `engine-v2` into `main`.
- **2026-12-18:** Phase 2's migration is finished: all 141 legacy groups are audited in AUDIT.md and the deck reaches its targets for categories (87), pairs (3,081) and clue length. The weak spot left is characters in only one category (69%), which is what Phase 3 grows. 2.2–2.4b are on `engine-v2` only; they go live when the user OKs a merge to `main`.
- **2026-12-18:** 2.2: video-game characters outside SOURCES (the user's list plus the six games they added) are left out rather than guessed; the famous ones are under Open questions. The players' sitcoms (Friends, The Big Bang Theory, Modern Family) now feed literal categories like moms, dads and work in a restaurant.
- **2026-12-18:** Look: direction A, **always dark**, whole uncropped photos, and the **"game show" palette (charcoal, cream, red)**. The user dislikes busy palettes ("too many colours"), so new UI keeps to those three plus black outlines.
- **2026-12-18:** The user answered:
  - **Go live:** yes, merge `engine-v2` into `main` (2.7).
  - **Look:** direction **A, party game**, though they don't love everything about it; B and C look "too cheap or generic".
  - **Nancy Drew:** not known, so she was removed (now under "Not known" in SOURCES).
- **2026-12-18:** The user asked for **in-game feedback** ("so after a few rounds you know what we liked, and how easy it was"), a **UI refresh** (a contemporary 2026/27 look), and **commit + push** as work goes on. New order: 2.1b → 2.6 feedback → 2.7 go live → 2.8 UI refresh → 2.2–2.4. `engine-v2` is now on GitHub. `main`, which serves the live game, is untouched until 2.7.
- **2026-12-18:** The user checked SOURCES. They **don't know** Sesame Street, Peppa Pig, Freddy Fazbear, Tony the Tiger or the Kool-Aid Man; these are now listed under "Not known" in SOURCES. They **added** The Last of Us, Crash Bandicoot, Control, Alan Wake, Portal and God of War. Everything they don't know is American kids' TV or an American ad mascot, so later batches avoid that kind of pick (2.1b drops Mr. Clean, Felix the Cat, the Cat in the Hat and Krypto) and use the names they grew up with in Argentina (Wally, not Waldo).
- **2026-12-18:** The user answered the first round of questions:
  - The game stays **in English**.
  - Real people and fictional characters **can share a category**.
  - Show **"from X" under every character** (Phase 1.3).
  - The players are **the user and Cande** for now, so SOURCES (their watched lists) is the main guide to who they know.
  - **Argentine folklore and pop culture are OK to add.** The user isn't sure every candidate is wanted, so add them sparingly and let playtests decide.
- **2026-12-18:** Phase 1 complete on `engine-v2`. The engine deals from `CATEGORIES` (currently the 8 gold ones), and the validator, dealing tests, and image checker are all in `tools/`. Next is the Phase 2 audit, which also brings the deck to the ≥ 40 categories needed before Engine v2 can go live.
- **2026-12-18:** Phase 0 complete (0.4 deck code, 0.5 stale-image fix). `roadmap-phase-0` keeps today's gameplay, so it can be merged to `main` whenever the user likes. Phase 1 continues on `engine-v2`, branched from it, because Engine v2 changes what seeds deal and mustn't go live before Phase 2.
- **2026-12-18:** Phase 0.3 done: `tools/deal.js`. Its first runs already show the Phase 2 problems. "banana" round 1 pairs Dexter with Jimmy Neutron (two boy geniuses: seeing one gives away the other), and "dulce de leche" round 7 pairs Scooby-Doo with Snoopy under a joke clue.
- **2026-12-18:** Phase 0.2 done. The page is split into `index.html` (UI), `deck.js` (`DECK`), and `game.js` (`deal`), with no gameplay change. Found the stale-image bug (0.5).
- **2026-12-18:** Clue style = short, literal categories following the user's 8 gold examples (see CLUE_GUIDE). Pairs must come from different worlds. The data model moves from fixed pairs to category membership. Work proceeds one backlog item per session.
