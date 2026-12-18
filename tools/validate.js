#!/usr/bin/env node
// Check the engine v2 deck (CHARACTERS + CATEGORIES in deck.js) against the rules
// in docs/CLUE_GUIDE.md, and print the scoreboard from docs/BACKLOG.md.
//
//   node tools/validate.js            errors, warnings, scoreboard
//   node tools/validate.js --verbose  also list every character in only one category
//
// Exit code 1 when there are errors (warnings don't fail).

const DECK = require('../deck.js');
const { deckCode, world } = require('../game.js');

const verbose = process.argv.includes('--verbose');
const { CHARACTERS, CATEGORIES } = DECK;
const errors = [];
const warnings = [];

const MIN_MEMBERS = 6;
const MIN_WORLDS = 4;
const MAX_WORDS = 8;
const FILLER = /\b(basically|literally|somehow|whole|entire|always)\b|whether they like it or not|!/i;
const CHARACTER_KEYS = new Set(['from', 'u', 'wiki']);
const CATEGORY_KEYS = new Set(['id', 'kind', 'clue', 'members', 'sameUniverseOk']);
const nonEmpty = v => typeof v === 'string' && v.trim() !== '';

// ---- Characters ----
for (const [name, c] of Object.entries(CHARACTERS)) {
  const where = `character "${name}"`;
  if (name !== name.trim() || !name) errors.push(`${where}: name has stray spaces or is empty`);
  if (!c || typeof c !== 'object') { errors.push(`${where}: must be an object`); continue; }
  for (const k of Object.keys(c)) if (!CHARACTER_KEYS.has(k)) errors.push(`${where}: unknown field "${k}" (typo?)`);
  if (!nonEmpty(c.from)) errors.push(`${where}: needs a "from"`);
  if ('u' in c && c.u !== false && !nonEmpty(c.u)) errors.push(`${where}: "u" must be a world name or false`);
  if ('wiki' in c && !nonEmpty(c.wiki)) errors.push(`${where}: "wiki" must be a non-empty title`);
  if (c.wiki === name) warnings.push(`${where}: "wiki" is the same as the name; drop it`);
}

// ---- Categories ----
const ids = new Set();
const clues = new Map();
const membership = new Map(Object.keys(CHARACTERS).map(n => [n, []]));
let dealablePairs = 0;
const wordCounts = [];

for (const cat of CATEGORIES) {
  const where = `category "${cat.id}"`;
  for (const k of Object.keys(cat)) if (!CATEGORY_KEYS.has(k)) errors.push(`${where}: unknown field "${k}" (typo?)`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cat.id || '')) errors.push(`${where}: id must be kebab-case`);
  if (ids.has(cat.id)) errors.push(`${where}: duplicate id`);
  ids.add(cat.id);
  if (cat.kind !== 'specific' && cat.kind !== 'generic') errors.push(`${where}: kind must be "specific" or "generic"`);

  const clue = cat.clue || '';
  if (!clue.startsWith('Both of you ')) errors.push(`${where}: clue must start with "Both of you"`);
  if (!clue.endsWith('.')) errors.push(`${where}: clue must end with a period`);
  if (/\s{2,}/.test(clue)) errors.push(`${where}: clue has double spaces`);
  if (clues.has(clue)) errors.push(`${where}: same clue as "${clues.get(clue)}"`);
  clues.set(clue, cat.id);
  const words = clue.split(/\s+/).filter(Boolean).length;
  wordCounts.push(words);
  if (words > MAX_WORDS) warnings.push(`${where}: clue is ${words} words (max ${MAX_WORDS}): "${clue}"`);
  const filler = FILLER.exec(clue);
  if (filler) warnings.push(`${where}: filler "${filler[0]}" in clue (CLUE_GUIDE section 3)`);

  const members = Array.isArray(cat.members) ? cat.members : [];
  const seen = new Set();
  const known = [];
  for (const m of members) {
    if (seen.has(m)) errors.push(`${where}: "${m}" listed twice`);
    seen.add(m);
    if (!CHARACTERS[m]) errors.push(`${where}: "${m}" is not in CHARACTERS`);
    else { known.push(m); membership.get(m).push(cat.id); }
  }
  if (members.length < MIN_MEMBERS) errors.push(`${where}: ${members.length} members (min ${MIN_MEMBERS})`);
  const worlds = new Set(known.map(m => world(m, DECK)));
  if (!cat.sameUniverseOk && worlds.size < MIN_WORLDS) {
    errors.push(`${where}: members come from ${worlds.size} worlds (min ${MIN_WORLDS})`);
  }
  for (let i = 0; i < known.length; i++) {
    for (let j = i + 1; j < known.length; j++) {
      if (cat.sameUniverseOk || world(known[i], DECK) !== world(known[j], DECK)) dealablePairs++;
    }
  }
}

const orphans = [...membership].filter(([, cats]) => cats.length === 0).map(([n]) => n);
const single = [...membership].filter(([, cats]) => cats.length === 1).map(([n]) => n);
if (orphans.length) warnings.push(`${orphans.length} character${orphans.length === 1 ? " is" : "s are"} in no category: ${orphans.join(', ')}`);
if (single.length) {
  warnings.push(`${single.length} character${single.length === 1 ? " is" : "s are"} in only one category (goal: 2+)` +
    (verbose ? `: ${single.join(', ')}` : '; --verbose lists them'));
}

// ---- Report ----
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0) + '%';
const sorted = [...wordCounts].sort((a, b) => a - b);
const generic = CATEGORIES.filter(c => c.kind === 'generic').length;
const chars = membership.size;
const multi = [...membership.values()].filter(c => c.length >= 2).length;
const row = (label, value) => console.log('  ' + (label + ' ').padEnd(28, '.') + ' ' + value);

console.log(`Deck code ${deckCode(DECK)}\n`);
console.log(`ERRORS (${errors.length})`);
errors.forEach(e => console.log('  ✗ ' + e));
console.log(`\nWARNINGS (${warnings.length})`);
warnings.forEach(w => console.log('  ! ' + w));
console.log('\nSCOREBOARD');
row('Categories', `${CATEGORIES.length} (${generic} generic = ${pct(generic, CATEGORIES.length)}, target ~33%)`);
row('Characters', `${chars} (${multi} in 2+ categories = ${pct(multi, chars)}, target 80%)`);
row('Dealable pairs', `${dealablePairs} (target 3,000+)`);
row('Clues of 8 words or fewer', `${wordCounts.filter(w => w <= MAX_WORDS).length}/${wordCounts.length}` +
  (sorted.length ? `, median ${sorted[Math.floor(sorted.length / 2)]}, longest ${sorted[sorted.length - 1]}` : ''));
row('Legacy groups left', `${(DECK.GROUPS || []).length} (Phase 2 takes this to 0)`);

process.exitCode = errors.length ? 1 : 0;
