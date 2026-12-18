#!/usr/bin/env node
// Summarises the ratings the phones send with "Send feedback" (Backlog 2.6).
//
//   node tools/feedback.js pasted.txt
//   node tools/feedback.js < pasted.txt
//
// Paste the text from both phones into one file; extra lines are ignored.
// Each phone only knows the character it was shown, so this tool uses deal()
// to work out each player's own character, which shows who was too easy or
// too hard to guess. That only works while the deck code still matches.
'use strict';
const fs = require('fs');
const DECK = require('../deck.js');
const { deal, deckCode } = require('../game.js');

const file = process.argv[2];
if (file === '--help' || file === '-h') {
  console.log('Usage: node tools/feedback.js [file]   (reads stdin without a file)');
  process.exit(0);
}
const text = fs.readFileSync(file || 0, 'utf8');
const CODE = deckCode(DECK);

// R3 P1 · deck M7FJ · word "banana" · clue "Both of you are giants." · saw King Kong · fun 👍 · ...
const QUOTED = '("(?:[^"\\\\]|\\\\.)*")';
const LINE = new RegExp('^R(\\d+) P([12]) · deck (\\S+) · word ' + QUOTED + ' · clue ' + QUOTED + ' · saw (.+?)( · .*)?$');
const NOTE = new RegExp(' · note ' + QUOTED + '$');

const entries = [];
for (const raw of text.split(/\r?\n/)) {
  const m = raw.trim().match(LINE);
  if (!m) continue;
  const e = { round: +m[1], role: +m[2], code: m[3], word: JSON.parse(m[4]), clue: JSON.parse(m[5]), shown: m[6] };
  let rest = m[7] || '';
  const note = rest.match(NOTE);
  if (note) { e.note = JSON.parse(note[1]); rest = rest.slice(0, note.index); }
  for (const part of rest.split(' · ').filter(Boolean)) {
    if (part.startsWith('fun ')) e.fun = part.slice(4);
    else if (part.startsWith('guessing ')) e.guess = part.slice(9);
    else if (part === "didn't know them") e.unknown = true;
    else if (part === "clue doesn't fit") e.clueOff = true;
  }
  // Own character: only recoverable with the same deck the phones used.
  if (e.code === CODE) {
    const d = deal(e.word, e.round, DECK);
    const shownCheck = e.role === 1 ? d.p2 : d.p1;
    if (d.clue === e.clue && shownCheck === e.shown) e.own = e.role === 1 ? d.p1 : d.p2;
  }
  entries.push(e);
}

if (!entries.length) {
  console.log('No feedback lines found. Paste the text from "Send feedback" (lines start with "R<round> P<player> · deck").');
  process.exit(1);
}

// Both phones may rate the same round; dedupe identical lines (pasted twice).
const seen = new Set();
const list = entries.filter(e => {
  const k = [e.code, e.word, e.round, e.role].join('|');
  if (seen.has(k)) return false;
  seen.add(k);
  return true;
});

const count = (arr, f) => arr.reduce((acc, e) => { const v = f(e); if (v) acc[v] = (acc[v] || 0) + 1; return acc; }, {});
const fmt = (obj, order) => order.filter(k => obj[k]).map(k => `${k} ${obj[k]}`).join(' · ') || '-';
const FUN = ['👍', '😐', '👎'];
const GUESS = ['too easy', 'just right', 'too hard', 'gave up'];
const rounds = new Set(list.map(e => [e.code, e.word, e.round].join('|')));
const stale = list.filter(e => e.code !== CODE).length;

console.log(`Feedback: ${list.length} ratings from ${rounds.size} rounds. Current deck ${CODE}` +
            (stale ? `; ${stale} ratings come from another deck, so their own characters can't be worked out.` : '.'));
console.log(`  Fun ........ ${fmt(count(list, e => e.fun), FUN)}`);
console.log(`  Guessing ... ${fmt(count(list, e => e.guess), GUESS)}`);

// By clue, least fun first, so the categories to fix come up top.
const byClue = {};
for (const e of list) (byClue[e.clue] = byClue[e.clue] || []).push(e);
const score = es => es.reduce((s, e) => s + (e.fun === '👍' ? 1 : e.fun === '👎' ? -1 : 0), 0) / es.length;
console.log('\nBY CLUE (least fun first)');
for (const [clue, es] of Object.entries(byClue).sort((a, b) => score(a[1]) - score(b[1]))) {
  const off = es.filter(e => e.clueOff).map(e => e.shown);
  console.log(`  ${clue}  (${es.length})  fun: ${fmt(count(es, e => e.fun), FUN)}  ·  guessing: ${fmt(count(es, e => e.guess), GUESS)}` +
              (off.length ? `  ·  doesn't fit: ${off.join(', ')}` : ''));
}

const tally = names => {
  const t = count(names.map(n => ({ n })), x => x.n);
  return Object.entries(t).sort((a, b) => b[1] - a[1]).map(([n, k]) => k > 1 ? `${n} ×${k}` : n).join(', ') || '-';
};
console.log('\nCHARACTERS');
console.log(`  Didn't know ............ ${tally(list.filter(e => e.unknown).map(e => e.shown))}`);
console.log(`  Clue doesn't fit ....... ${tally(list.filter(e => e.clueOff).map(e => e.shown))}`);
const own = g => tally(list.filter(e => g.includes(e.guess) && e.own).map(e => e.own));
console.log(`  Too easy to guess ...... ${own(['too easy'])}`);
console.log(`  Too hard or gave up .... ${own(['too hard', 'gave up'])}`);

const notes = list.filter(e => e.note);
if (notes.length) {
  console.log('\nNOTES');
  for (const e of notes) {
    const who = e.own ? `${e.own}, seeing ${e.shown}` : `saw ${e.shown}`;
    console.log(`  R${e.round} P${e.role} "${e.word}" (${who}): ${e.note}`);
  }
}

console.log('\nEVERY RATING');
for (const e of list) {
  const bits = [e.fun, e.guess, e.unknown && "didn't know them", e.clueOff && "clue doesn't fit"].filter(Boolean).join(', ');
  const who = e.own ? `${e.own} (saw ${e.shown})` : `saw ${e.shown}`;
  console.log(`  R${e.round} P${e.role} "${e.word}" ${e.clue} ${who}: ${bits || 'note only'}`);
}
