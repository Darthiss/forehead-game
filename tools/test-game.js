#!/usr/bin/env node
// Checks the dealing rules in game.js against the real deck. Run after any change
// to game.js or deck.js:   node tools/test-game.js
// Exit code 1 when a rule is broken.

const DECK = require('../deck.js');
const { deal, world } = require('../game.js');

const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const cats = DECK.CATEGORIES;
const n = cats.length;
const byClue = new Map(cats.map(c => [c.clue, c]));
const seeds = Array.from({ length: 1000 }, (_, i) => 'seed' + i).concat(['banana', 'año', 'dulce de leche', 'x']);
const CYCLES = 3;

// 1. Same input, same deal. Secret word case and surrounding spaces don't matter.
for (const seed of seeds.slice(0, 50)) {
  for (let r = 1; r <= 2 * n; r++) {
    const a = JSON.stringify(deal(seed, r, DECK));
    check(a === JSON.stringify(deal(seed, r, DECK)), `"${seed}" r${r}: not deterministic`);
    check(a === JSON.stringify(deal('  ' + seed.toUpperCase() + ' ', r, DECK)), `"${seed}" r${r}: case/spaces change the deal`);
  }
}
check(JSON.stringify(deal('banana', 0, DECK)) === JSON.stringify(deal('banana', 1, DECK)), 'round 0 should act as round 1');

// 2-4. Every deal: valid members of its category, from different worlds. No clue
// repeats within a cycle of n rounds. No character repeats within a cycle while the
// category still had a fresh pair from different worlds. Track which pairs come up.
const seenPairs = new Set();
let deals = 0;
let repeats = 0, sessionsWithEarlyRepeat = 0;
for (const seed of seeds) {
  for (let cycle = 0; cycle < CYCLES; cycle++) {
    const cluesThisCycle = new Set();
    const used = new Set();
    let earlyRepeat = false;
    for (let r = cycle * n + 1; r <= (cycle + 1) * n; r++) {
      const d = deal(seed, r, DECK);
      deals++;
      const cat = byClue.get(d.clue);
      if (!cat) { check(false, `"${seed}" r${r}: clue not in CATEGORIES`); continue; }
      check(!cluesThisCycle.has(d.clue), `"${seed}" r${r}: clue repeated within its cycle`);
      cluesThisCycle.add(d.clue);
      check(d.p1 !== d.p2, `"${seed}" r${r}: both players got ${d.p1}`);
      check(cat.members.includes(d.p1) && cat.members.includes(d.p2), `"${seed}" r${r}: player not in "${cat.id}"`);
      check(cat.sameUniverseOk || world(d.p1, DECK) !== world(d.p2, DECK),
        `"${seed}" r${r}: same-world pair ${d.p1} / ${d.p2}`);
      seenPairs.add(cat.id + ':' + [d.p1, d.p2].sort().join('|'));
      if (used.has(d.p1) || used.has(d.p2)) {
        repeats++;
        if (r - cycle * n <= 10) earlyRepeat = true;
        const fresh = cat.members.filter(m => !used.has(m));
        const freshPair = fresh.some(a => fresh.some(b => b !== a && (cat.sameUniverseOk || world(a, DECK) !== world(b, DECK))));
        check(!freshPair, `"${seed}" r${r}: repeated ${used.has(d.p1) ? d.p1 : d.p2} though "${cat.id}" had a fresh pair`);
      }
      used.add(d.p1);
      used.add(d.p2);
    }
    if (cycle === 0 && earlyRepeat) sessionsWithEarlyRepeat++;
    check(cluesThisCycle.size === n, `"${seed}" cycle ${cycle}: only ${cluesThisCycle.size}/${n} clues`);
  }
}

// 5. Every pair the deck allows can actually be dealt.
let dealable = 0;
for (const cat of cats) {
  for (let i = 0; i < cat.members.length; i++) {
    for (let j = i + 1; j < cat.members.length; j++) {
      const [a, b] = [cat.members[i], cat.members[j]];
      if (cat.sameUniverseOk || world(a, DECK) !== world(b, DECK)) dealable++;
    }
  }
}
check(seenPairs.size === dealable, `only ${seenPairs.size} of ${dealable} dealable pairs ever came up`);

const unique = [...new Set(failures)];
console.log(`${deals} deals over ${seeds.length} secret words × ${CYCLES} full cycles of ${n} clues`);
console.log(`pairs that came up: ${seenPairs.size}/${dealable}`);
console.log(`characters repeated within a cycle: ${repeats}; sessions with a repeat in their first 10 rounds: ${sessionsWithEarlyRepeat}/${seeds.length}`);
if (unique.length) {
  console.log(`\nFAILED (${unique.length}):`);
  unique.slice(0, 20).forEach(f => console.log('  ✗ ' + f));
  if (unique.length > 20) console.log(`  ... and ${unique.length - 20} more`);
  process.exitCode = 1;
} else {
  console.log('All dealing rules hold.');
}
