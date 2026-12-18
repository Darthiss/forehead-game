# Playtest log

Notes from real games. **Claude reads this before any content work. What happened in real games overrides the guide's assumptions.**

Short notes are fine. Note the secret word and round number when you can, so the round can be reproduced with `node tools/deal.js <word> <round>`.

## Logging a game with the in-game ratings

1. After each round, both players tap the "Rate this round" buttons at the bottom of the reveal screen.
2. After the session, each phone taps **Send feedback** on the setup screen and pastes the text into the chat with Claude. The text has one line per rated round.
3. Claude saves the text to a scratch file, runs `node tools/feedback.js <file>`, and adds a dated note below with what it found: clues that weren't fun, characters nobody knew, who was too easy or too hard to guess. Those notes drive the next content batch.
4. Once the feedback has arrived, tap **Clear** on each phone.

## Template

```
### YYYY-MM-DD · word "banana" · rounds 1–8 · deck code ____
- R3 "Both of you are bald." Aang / Mr. Potato Head: great, took 9 questions
- R5 too easy: guessed in 1 question, because ...
- R6 didn't know: Kamaji
- General: ...
```

## Notes

### 2026-12-18 · word "stormy volcano" · rounds 1–4 · deck HTJX (v2.0, the first in-game ratings)
Player 1 rated 4 rounds, Player 2 rated 2. Fun 👍 3 · 😐 3. Guessing: too easy 3 · just right 2 · too hard 0.

| Round | Clue | Player 1 · Player 2 | Ratings |
|---|---|---|---|
| R1 | were adopted | Stitch · Lewis | 👍 👍 · Stitch too easy, Lewis just right |
| R2 | are monkeys or apes | Marcel · Abu | 😐 😐 · Marcel too easy |
| R3 | wear a mask | Mr. Incredible · Bane | 👍 · Mr. Incredible too easy |
| R4 | have no bones | Patrick Star · Octopus | 😐 · just right |

- **The user, overall:** "way better than before, more diversity and the clues are more generic and nice! But some of them are maybe a little bit obvious? It lacks a bit of mischief or trickiness."
- **What made them easy:** each "too easy" character is famous *for* the clue. Stitch's whole story is being adopted, Marcel is "the monkey", and a mask leads straight to superheroes. Lewis, whose adoption story is less famous, was "just right". So the fun clues stay; the problem is which members they deal.
- **Monkeys or apes** got 😐 from both phones. A species clue names what you are, and every member's main trait is being a monkey, so there's nothing to work out.
- **No bones** got 😐 but "just right": half its members were textbook invertebrates (earthworm, sea urchin), which makes for a biology quiz rather than a surprise.
- **Nobody marked** "didn't know" or "doesn't fit".
- **Fixed in 6.1:** the rule below is in CLUE_GUIDE §9 and BACKLOG Phase 6. Adopted loses Stitch and Stuart Little and gains Leia, Eleven and Kristoff. Mask loses Batman, Spider-Man and Mr. Incredible and gains Hannibal Lecter, Catwoman, Tokyo and the Foot Soldiers. No bones loses the earthworm and sea urchin and gains Olaf, Slimer and Woody. Monkeys or apes is retired.
- **Rule from this playtest:** the clue should be a *side fact* about each member, not the first thing people say about them. The trickiest members are famous characters for whom the clue is true but unexpected: Superman was adopted, Woody has no bones.

### 2026-12-18 · feedback on the original deck
- Clues are too easy. They need to be shorter and sometimes more generic.
- Target style: the 8 gold examples (healers, giants, princesses, eat a lot, disguises, DreamWorks, four fingers, underwater animals). See CLUE_GUIDE §2.
