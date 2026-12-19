# Clue guide

How to write a category (one clue plus the characters it fits) that makes a round fun. Check every new or rewritten clue against this guide.

## 1. Why the current clues are too easy

Each player sees **the clue + their partner's character**. Their own character is whatever fits the clue *and* goes with the partner's. That gives two ways to leak the answer:

| Leak | Example from the current deck | Why it's easy |
|---|---|---|
| **Clue too narrow** | "Both of your characters turn everything ice-cold the moment they touch it." (Elsa / Jack Frost) | Only 2–3 famous characters fit. The first guess is right. |
| **Pair too related** | "...family reunions that get complicated when everyone's a god." (Zeus / Poseidon, Loki / Thor) | Seeing Thor points straight at Loki. |
| **Relationship, not a shared trait** | "Both of your characters gave the other their actual voice." (Tom Hanks / Woody) | Your partner's card *is* your answer. |
| **Vibes instead of facts** | "...let life's problems just roll right off them, man." | The partner can't answer yes/no consistently, and the long wording gives away a specific character. |

The fix: **a broad, literal clue + two characters from different worlds.** The clue sets a large pool of candidates, the partner's character shows how differently the clue can apply, and the questions do the rest.

## 2. The target style (from the user)

| Clue | Example pair | Category type |
|---|---|---|
| Both of you are animals that live underwater. | Seahorse · Sea urchin | Kind of being |
| Both of you are healers. | Jesus · Dr. Hibbert (The Simpsons) | Job / role |
| Both of you are giants. | Polyphemus the Cyclops (The Odyssey) · King Kong | Body / size |
| Both of you eat a lot. | — | Habit (generic) |
| Both of you are princesses. | Azula (Avatar: TLA) · Vanellope von Schweetz (Wreck-It Ralph) | Title / status |
| Both of you wear disguises. | Team Rocket (Pokémon) · Robbie Rotten (LazyTown) | Gimmick |
| Both of you are from DreamWorks movies. | B.O.B. (Monsters vs Aliens) · Hiccup (How to Train Your Dragon) | Meta / production |
| Both of you have four fingers. | Bob the Builder · E.T. | Anatomy (generic) |

What they share:

1. **One concrete property.** No metaphor, pun, or flourish.
2. **Short.** 3–7 words after "Both of you".
3. **Broad.** Dozens of characters fit.
4. **A wildly mismatched pair.** A messiah and a cartoon doctor; a Greek monster and a movie ape. The fun is in the mismatch.
5. **Anything can be a "character":** real animals (sea urchin), groups (Team Rocket), deities (Jesus), mythological figures, mascots, real people.

## 3. Format

- Template: **`Both of you [are / have / can / wear / eat / live / were] ___.`**
- 8 words max in total. Aim for 4–6.
- Sentence case, ending with a period.
- Plural nouns: "are princesses", not "are a princess".
- Don't mention a franchise, genre, or medium unless that *is* the category (`are from DreamWorks movies`, `were played by Johnny Depp`).
- Banned filler: *basically, literally, somehow, whole, entire, always* (unless literal), *whether they like it or not*, exclamation marks, "man".

## 4. Two kinds of clue (mix them)

| Kind | Examples | Feel | Target share |
|---|---|---|---|
| **Specific**: clear membership | are princesses · are from DreamWorks · were played by Robin Williams · are lawyers | Structured: the guesser can narrow down methodically | ~2/3 |
| **Generic**: a property lots of characters have | eat a lot · have four fingers · wear glasses · are bald · never talk | Chaotic and surprising; harder | ~1/3 |

The user asked for clues that are "sometimes more generic", so don't let the deck become all-specific.

## 5. Pairing rules (enforced in code from Phase 1)

1. **Different universe.** Each character has a `from` (and optionally a `u` universe override). Shared universes: all Marvel = `Marvel`, all Star Wars = `Star Wars`, Harry Potter + Fantastic Beasts = `Wizarding World`, Shrek + Puss in Boots = `Shrek`, Mario/Zelda/etc. = `Nintendo`, and so on.
2. **No duos, rivals, family, or actor-and-role**, even across universes. When two members of one category are linked like that but come from different works, give one of them the other's world as `u` so the code never pairs them. Examples: Mavis (Hotel Transylvania) has `u: "Dracula"` because Dracula is her dad, and Kratos (God of War) has `u: "Greek mythology"` because he is Zeus's son.
3. **Meta categories** (studio, actor, author, mythology) still pick members from *different films or shows*.
4. **No single "canonical" answer.** If the clue makes everyone think of one character first, either drop that character from the category or broaden the clue.
5. **Mix types where possible:** animal + cartoon, real person + fictional, god + sitcom character, video game + musical.
6. **Both characters must be known to the players** ([SOURCES.md](SOURCES.md)). The partner has to answer questions about them confidently.

## 6. Membership rules

- **At least 6 members across at least 4 universes** per category. More is better: each extra member multiplies the possible pairs.
- Membership must be **plainly true**. "Does Buzz Lightyear fly?" starts an argument, so leave him out of `can fly`.
- A character can (and should) be in **many categories**. Shrek: green, from DreamWorks, lives in a swamp, a dad (Shrek the Third), played by Mike Myers. Aim for every character in at least 2.
- Groups are fine as a single character (`Team Rocket`, `The Minions`, `The Teletubbies`).

## 7. Rewrite examples from the current deck

| Current clue (pairs) | Verdict | Becomes |
|---|---|---|
| "Both of your characters are green from head to toe, whether they like it or not." (Shrek/Hulk, Green M&M/Yoda) | KEEP, shorten | `Both of you are green.` Add She-Hulk, the Grinch, Mike Wazowski, Disgust, Rex, Plankton... |
| "Both of your characters are man's best friend, minus most of the actual bravery." (Scooby-Doo/Snoopy) | KEEP, de-joke | `Both of you are dogs.` Add Bluey, Krypto, Dug, Bolt, Goofy, Slinky... |
| "Both of your characters have a parent who definitely wasn't human, and the strength shows it." | REWRITE | `Both of you are super strong.` (Hercules, Luke Cage, Popeye, Mr. Incredible...) |
| "Both of your characters gave the other their actual voice." (Tom Hanks/Woody) | REWRITE as meta | `Both of you were played by Tom Hanks.` (Woody, Forrest Gump, Chuck Noland...) |
| "...family reunions that get complicated when everyone's a god." (Zeus/Poseidon) | MERGE | Into `Both of you are gods.` with cross-universe members (Zeus, Thor, Khonshu, Maui...) |
| "Both of your characters turn everything ice-cold the moment they touch it." | DROP | Too narrow. Elsa moves to `are kings or queens`, `can do magic`. |
| "Both of your characters let life's problems just roll right off them, man." | DROP | Vibes. The Dude / Shaggy go elsewhere (`are lazy`?). |
| "Both of your characters have the word 'man' in their name." | KEEP, shorten | `Both of you have "man" in your name.` |
| "Both of your characters wear glasses." | KEEP | Already right. Grow it to 10+ members. |

## 8. Checklist (run before adding a category)

- [ ] Starts with "Both of you", is 8 words or fewer, is literal, ends with a period.
- [ ] I can name **10+** fitting characters the players know; the deck has **≥ 6 members in ≥ 4 universes**.
- [ ] No member is *the* obvious answer everyone guesses first.
- [ ] At most ⅓ of the members are **headliners** (the clue is what they're famous for), and at least ⅓ are **curveballs** (§9).
- [ ] No member is named after the clue word (Scar under "have a scar", Blackbeard under "have a beard"): players guess that name first. A title shared by every member is fine (Queen Elinor under "are queens"), because the clue already says it.
- [ ] For each member, a yes/no question about the trait gets a confident answer.
- [ ] Each member is known to the players (from SOURCES, or universally famous). If unsure, list them under "Open questions" in the backlog.
- [ ] Tagged `kind: 'specific'` or `kind: 'generic'`.
- [ ] Not just a reworded legacy clue that still points to one character.

## 9. Tricky, not obvious (from the first v2.0 playtest, 2026-12-18)

The players liked the short, literal clues but found some rounds "a little obvious" and asked for a bit of mischief. Every "too easy" character in that playtest was famous *for* the clue: Stitch under "were adopted", Marcel under "are monkeys or apes", Mr. Incredible under "wear a mask" (a mask points straight at superheroes). The guesser's first few guesses are the characters the clue is best known for, so those are the ones to leave out.

Sort each member into one of three kinds:

| Kind | What it is | Examples | How many |
|---|---|---|---|
| **Headliner** | The clue is what they're famous for. Guessed first. | Stitch (adopted) · Batman (mask) · Marcel (monkey) · Earthworm (no bones) | At most ⅓; none if a better member exists |
| **Fair** | The clue fits them well, but they aren't the first one people name. | Lewis (adopted) · Daredevil (mask) · Snail (no bones) | The rest |
| **Curveball** | A famous character for whom the clue is true but unexpected. Plainly true once you think of it. | Superman, Loki, Leia (adopted) · Woody, Olaf (no bones) · Hannibal Lecter, Tokyo (mask) · Bob the Builder (four fingers) | At least ⅓ |

- **The user confirmed this is the target** (2026-12-18): "no bones → Woody from Toy Story. That's the style I want to see more often." The best curveballs are a different *kind* of thing from the clue's obvious members: a toy, a snowman, a god, a logo, a myth.
- **Curveballs are the mischief.** When the partner's card is a curveball (you see Woody under "no bones"), the guesser has to throw away their first idea of the clue, and every question counts. The user's gold pairs work this way: Azula and Vanellope are princesses, Bob the Builder has four fingers.
- **A curveball must still be plainly true** (§6). "Woody has no bones" is a fact nobody would argue with once they think of it; "Buzz can fly" is an argument. If the partner would say "wait, really?" and need to check, leave it out.
- **Species clues** (`are pigs`, `are monkeys`) are all headliners by nature, because the clue names what you are. Keep one only if its pool is big and holds curveballs (Goofy and Slinky are dogs); otherwise retire it. `Monkeys or apes` was retired for this reason.
- Give curveballs to characters in few categories. Someone in 6 or more (Darth Vader, Sonic, Po) is usually dealt early in a session, so a new tag on them is rarely seen.
- Don't make members obscure to dodge the obvious: a curveball is a character everyone knows, with a link to the clue nobody expects.
