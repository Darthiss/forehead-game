# Forehead Game

A two-phone "who am I?" guessing game in one static page ([index.html](index.html)). No build step, no dependencies, no backend. Played on phones; the repo is `Darthiss/forehead-game` on GitHub.

## How a round works

1. Both players agree on a secret word (typed, or rolled with the dice and sent to the other phone as a `?w=` link), pick Player 1 / Player 2, and tap Start game (always round 1).
2. Both phones compute the same `{clue, pair}` from `seed + round`. Each phone shows **the clue + the partner's character**, never your own.
3. Players take turns asking yes/no questions to work out their own character. Then both tap Next round (the round badge must match on both phones), or Exit (two taps) to end the game.

**What a player knows = the clue + their partner's character.** Every clue and pairing decision follows from this. If either one points straight at your character, the round is ruined.

## Code map

Three files, loaded in order with plain `<script src>`. Both JS files also work with Node's `require()`.

- [deck.js](deck.js): all content, exported as `DECK`.
  - `CHARACTERS`: `{name: {from, u?, wiki?}}`. `from` is the "from X" label under the name; `u` is the world that keeps pairs apart (defaults to `from`; `u: false` means no world, for real animals and people); `wiki` is the Wikipedia title for the picture when it isn't the name.
  - `CATEGORIES`: `[{id, kind: "specific"|"generic", clue, members}]`, one entry per clue. Every member must be in `CHARACTERS`.
- [game.js](game.js): `deal(seed, round, deck) → {clue, p1, p2}`. A pure, deterministic function. The seed is trimmed and lowercased. Each seed gets a shuffled order of all `CATEGORIES` (mulberry32 PRNG), so no clue repeats until all have been played. The pair is two members from different worlds (`world()`: `u`, else `from`), picked by `pickPair()`. `deal()` replays the earlier rounds of the same cycle and skips anyone already dealt, so a character never comes up twice in a session unless a category runs out. Player 1 *is* `p1` (their screen shows `p2`); Player 2 *is* `p2`. `deckCode(deck)` is the 4-letter version code shown on the setup screen. It hashes the deck plus the dealing functions' source, so **any new function that affects dealing must be added to its `logic` list**.
- [index.html](index.html): UI only. `startGame()` starts at round 1, Next round / Exit / "back to round N" move through the game, and `showRound()` calls `deal()` and shows the partner's character. The running game (word, round, role) is saved under `forehead-game-v1` so a reload resumes it (for up to 12 hours); Exit clears it. The dice (`rollWord()`) suggests an "adjective noun" word with `Math.random`, which is fine because it only fills the field: dealing sees nothing but the word. Its word lists must not contain words from the deck's clues or names. Words played on this phone are kept under `forehead-words-v1` to warn about a reused word. `fetchCharacterImage()` gets a thumbnail from the Wikipedia REST summary API and fails silently. The look (Phase 2.8) is set by CSS variables at the top: always dark, chunky black outlines, hard shadows, tilted stickers, and only three colours (charcoal, cream, red), because the user dislikes busy palettes. Round ratings ("Round over? Rate it" → "Send feedback") live in `localStorage` under `forehead-feedback-v1`; dealing never reads them.
- [tools/validate.js](tools/validate.js): checks `CHARACTERS` / `CATEGORIES` against the clue rules and prints the scoreboard. Run it after every deck edit; it must show 0 errors.
- [tools/test-game.js](tools/test-game.js): checks the dealing rules on the real deck (deterministic, no clue repeats within a cycle, no character repeats while a fresh pair exists, no same-world pairs, every allowed pair reachable). Run it after any change to game.js.
- [tools/check-images.js](tools/check-images.js): checks each character's Wikipedia picture lookup (`wiki`, else the name). Run it for new characters, e.g. `node tools/check-images.js Hiccup "Some Title"`. Answers are cached; Wikipedia rate-limits, so it can be slow.
- [tools/deal.js](tools/deal.js): prints what a secret word deals, using the same files as the page. Run `node tools/deal.js banana 1-20` to read rounds, `banana 7` for a single round, or add `--json` for scripts.
- [tools/feedback.js](tools/feedback.js): summarises the text the phones send with "Send feedback". It works out each player's own character with `deal()` and lists the clues that weren't fun, the characters nobody knew, and who was too easy or too hard to guess. Run `node tools/feedback.js pasted.txt` whenever the user pastes feedback, then write the findings into PLAYTEST.md.

## Hard rules

1. **Deterministic.** The same seed + round + deck gives the same output on both phones. Never use `Math.random`, dates, locale, screen size, or anything else that differs between devices when picking clues or pairs. Changing the deck changes what a seed deals; that's fine as long as both phones run the same version.
2. **Static and dependency-free.** Plain HTML/CSS/JS that works on mobile Safari and Chrome. Splitting into `deck.js` / `game.js` via `<script src>` is fine; bundlers and frameworks are not.
3. **Never show a player their own character.**

## Clue rules (full guide: [docs/CLUE_GUIDE.md](docs/CLUE_GUIDE.md))

The user's verdict on the original deck: **clues are too easy and too long.** On v2.0 (first playtest): much better and more varied, but **some rounds are a little obvious and need mischief**. Target style:

- **Short and literal:** `Both of you are princesses.` 8 words max, ideally 4–6. No riddles, jokes, or vibes.
- **Broad:** you should be able to name 10+ characters the players know that fit. If one character comes to mind instantly, the clue is too narrow.
- **Mismatched pairs from different worlds:** Jesus + Dr. Hibbert, Polyphemus + King Kong. Never the same franchise, a famous duo, rivals, family, or an actor and their role. Exception: meta categories (studio, actor), whose members come from different films.
- **Plainly true for both**, so the partner can answer yes/no without hesitating.
- **Known to the players.** For now the players are the user and Cande; see [docs/SOURCES.md](docs/SOURCES.md). The game stays in English. Real people and fictional characters can share a category.
- Mix **specific** clues (`are from DreamWorks`) with **generic** ones (`eat a lot`, `have four fingers`).
- **Tricky, not obvious:** the clue should be a side fact about each member, not what they're famous for. Leave out headliners (Stitch under adopted) and add curveballs (Woody has no bones, Superman was adopted): at most ⅓ headliners, at least ⅓ curveballs. See CLUE_GUIDE §9.

The user's gold examples:

| Clue | Pair |
|---|---|
| Both of you are animals that live underwater. | Seahorse · Sea urchin |
| Both of you are healers. | Jesus · Dr. Hibbert (The Simpsons) |
| Both of you are giants. | Polyphemus (The Odyssey) · King Kong |
| Both of you eat a lot. | — |
| Both of you are princesses. | Azula (Avatar: The Last Airbender) · Vanellope von Schweetz (Wreck-It Ralph) |
| Both of you wear disguises. | Team Rocket (Pokémon) · Robbie Rotten (LazyTown) |
| Both of you are from DreamWorks movies. | B.O.B. (Monsters vs Aliens) · Hiccup (How to Train Your Dragon) |
| Both of you have four fingers. | Bob the Builder · E.T. |

## How to work in this repo

- **The plan lives in [docs/BACKLOG.md](docs/BACKLOG.md).** Take the next unchecked item in the current phase. Do **one item per session**: don't mix engine changes with content batches, and don't skip ahead to later phases.
- Content goes in **batches** of about 10–15 categories or about 30 characters, never the whole deck at once.
- Category ideas: [docs/CATEGORY_BANK.md](docs/CATEGORY_BANK.md). Who the players know: [docs/SOURCES.md](docs/SOURCES.md). Player feedback: [docs/PLAYTEST.md](docs/PLAYTEST.md); read it before content work, since it overrides guesses.
- Check every change with the tools as they come online (Phase 0/1): `node tools/validate.js`, then `node tools/deal.js <seed> 1-20` to read rounds as the players would.
- When a session ends: tick the item in the backlog, add any decisions to its log, and put questions about whether the players know a character under "Open questions" rather than guessing.
- Raw inputs live in [sources/](sources/): `watched.csv` (Letterboxd export) and `tv-shows-*.png` (already transcribed into SOURCES.md, so there's no need to re-read the images).
