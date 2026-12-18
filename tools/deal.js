#!/usr/bin/env node
// Print the rounds a secret word deals, exactly as both phones would compute them.
// Uses the same deck.js and game.js the page loads, so it can't drift from the game.
//
//   node tools/deal.js <secret word> [round | from-to] [--json]
//
//   node tools/deal.js banana              rounds 1-10
//   node tools/deal.js banana 7            just round 7
//   node tools/deal.js "dulce de leche" 1-30
//   node tools/deal.js banana 1-5 --json   machine-readable, for scripts and checks

const DECK = require('../deck.js');
const { deal, deckCode, fromLabel } = require('../game.js');

const args = process.argv.slice(2);
const json = args.includes('--json');
const [seed, range = '1-10'] = args.filter(a => a !== '--json');

const match = /^(\d+)(?:-(\d+))?$/.exec(range);
if (!seed || !seed.trim() || !match) {
  console.error('Usage: node tools/deal.js <secret word> [round | from-to] [--json]');
  process.exit(1);
}
const from = Number(match[1]);
const to = Number(match[2] || match[1]);
if (from < 1 || to < from) {
  console.error(`Bad range "${range}": rounds start at 1 and "from" must not exceed "to".`);
  process.exit(1);
}

// Who each player IS. On the phones, each player sees the other one's character.
const rounds = [];
for (let round = from; round <= to; round++) rounds.push({ round, ...deal(seed, round, DECK) });

if (json) {
  console.log(JSON.stringify(rounds, null, 2));
} else {
  const label = name => {
    const from = fromLabel(name, DECK);
    return from ? `${name} (${from})` : name;
  };
  const which = from === to ? `round ${from}` : `rounds ${from}-${to}`;
  console.log(`Secret word "${seed.trim().toLowerCase()}" · ${which} · deck code ${deckCode(DECK)} (${DECK.CATEGORIES.length} categories)\n`);
  for (const r of rounds) {
    console.log(`R${r.round}`.padEnd(5) + r.clue);
    console.log(' '.repeat(5) + `Player 1 is ${label(r.p1)}  ·  Player 2 is ${label(r.p2)}\n`);
  }
}
