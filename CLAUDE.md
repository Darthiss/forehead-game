# Forehead Game

A two-phone "who am I?" guessing game in one static page ([index.html](index.html)). No build step, no dependencies, no backend. Played on phones; the repo is `Darthiss/forehead-game` on GitHub.

## How a round works

1. Both players agree on a secret word, type it on their own phone, set the same round number, and pick Player 1 / Player 2.
2. Both phones compute the same `{clue, pair}` from `seed + round`. Each phone shows **the clue + the partner's character**, never your own.
3. Players take turns asking yes/no questions to work out their own character.

**What a player knows = the clue + their partner's character.** Every clue and pairing decision follows from this. If either one points straight at your character, the round is ruined.

## Code map (all in index.html today)

- `GROUPS`: `[{clue, pairs: [[A, B], ...]}]`, about 141 groups with fixed pairs. Being replaced by `CHARACTERS` + `CATEGORIES` (see the backlog, Phase 1).
- `CONTEXT_LABELS`: the "from ___" subtitle, only for ambiguous names.
- `SEARCH_OVERRIDES`: the Wikipedia title when it differs from the display name.
- `reveal()`: `hashCode(seed + '-' + round) % GROUPS.length` picks the group, and `hashCode(key + '-pair')` picks the pair. Player 1 sees `pair[1]` (so Player 1 *is* `pair[0]`); Player 2 sees `pair[0]`.
- `fetchCharacterImage()`: thumbnail from the Wikipedia REST summary API; fails silently.

## Hard rules

1. **Deterministic.** The same seed + round + deck gives the same output on both phones. Never use `Math.random`, dates, locale, screen size, or anything else that differs between devices when picking clues or pairs. Changing the deck changes what a seed deals; that's fine as long as both phones run the same version.
2. **Static and dependency-free.** Plain HTML/CSS/JS that works on mobile Safari and Chrome. Splitting into `deck.js` / `game.js` via `<script src>` is fine; bundlers and frameworks are not.
3. **Never show a player their own character.**

## Clue rules (full guide: [docs/CLUE_GUIDE.md](docs/CLUE_GUIDE.md))

The user's verdict on the current deck: **clues are too easy and too long.** Target style:

- **Short and literal:** `Both of you are princesses.` 8 words max, ideally 4–6. No riddles, jokes, or vibes.
- **Broad:** you should be able to name 10+ characters the players know that fit. If one character comes to mind instantly, the clue is too narrow.
- **Mismatched pairs from different worlds:** Jesus + Dr. Hibbert, Polyphemus + King Kong. Never the same franchise, a famous duo, rivals, family, or an actor and their role. Exception: meta categories (studio, actor), whose members come from different films.
- **Plainly true for both**, so the partner can answer yes/no without hesitating.
- **Known to the players**: see [docs/SOURCES.md](docs/SOURCES.md).
- Mix **specific** clues (`are from DreamWorks`) with **generic** ones (`eat a lot`, `have four fingers`).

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
