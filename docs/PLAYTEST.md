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

### 2026-12-18 · feedback on the original deck
- Clues are too easy. They need to be shorter and sometimes more generic.
- Target style: the 8 gold examples (healers, giants, princesses, eat a lot, disguises, DreamWorks, four fingers, underwater animals). See CLUE_GUIDE §2.
