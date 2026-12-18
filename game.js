// game.js: deterministic dealing logic, shared by index.html and Node tools.
// Both phones must compute the same result from the same seed + round + deck,
// so never use Math.random, dates, locale, or anything device-dependent here.

// 32-bit string hash (Java-style), made non-negative.
function hashCode(str){
  let h = 0;
  for(let i=0; i<str.length; i++){
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

// Seeded pseudo-random numbers in [0, 1) (mulberry32). Integer-only maths, so the
// same seed gives the same sequence on every phone and browser.
function mulberry32(seed){
  let a = seed | 0;
  return function(){
    let t = a = (a + 0x6D2B79F5) | 0;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// Fisher-Yates shuffle driven by `rand`. Returns a new array.
function shuffled(list, rand){
  const a = list.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rand() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// The world a character belongs to, for keeping pairs apart: `u`, else `from`.
// u: false means no world (real animals), so every such character is its own world.
function world(name, deck){
  const c = deck.CHARACTERS[name];
  if(c.u === false) return '\u0000' + name;
  return c.u || c.from;
}

// Deal one round: the shared clue plus both players' characters.
// Player 1 IS p1 (their screen shows p2); Player 2 IS p2 (their screen shows p1).
//  - Clue: each secret word gets its own shuffled order of all categories, so no
//    clue repeats until every category has been played; then a new order starts.
//  - Pair: two members of that category from different worlds, skipping anyone
//    already dealt this cycle while the category has fresh members (pickPair).
function deal(seed, round, deck){
  const s = seed.trim().toLowerCase();
  const r = Math.max(1, Math.floor(round));
  const cats = deck.CATEGORIES;
  const cycle = Math.floor((r - 1) / cats.length);
  const order = shuffled(cats, mulberry32(hashCode(s + '#' + cycle)));

  // Replay this cycle's earlier rounds so nobody meets the same character twice
  // in a session. Re-deriving them keeps deal() a pure function of its inputs.
  const used = new Set();
  let dealt;
  for(let k = cycle * cats.length + 1; k <= r; k++){
    dealt = pickPair(order[(k - 1) % cats.length], mulberry32(hashCode(s + '|' + k)), used, deck);
    used.add(dealt.p1);
    used.add(dealt.p2);
  }
  return dealt;
}

// Two members of `cat` from different worlds, avoiding anyone in `used` while the
// category still has a fresh pair. With nothing used yet it deals exactly what
// the earlier one-round version did.
function pickPair(cat, rand, used, deck){
  const members = cat.members;
  const worlds = new Map(members.map(m => [m, world(m, deck)]));
  const apart = (a, m) => m !== a && (cat.sameUniverseOk || worlds.get(m) !== worlds.get(a));
  const fresh = members.filter(m => !used.has(m));
  const firsts = [fresh.filter(a => fresh.some(m => apart(a, m))), fresh, members].find(list => list.length);
  const a = firsts[Math.floor(rand() * firsts.length)];
  // Some member is always apart from `a` in a deck that passes tools/validate.js;
  // the last option is a safety net.
  const seconds = [fresh.filter(m => apart(a, m)), members.filter(m => apart(a, m)), members.filter(m => m !== a)]
    .find(list => list.length);
  const b = seconds[Math.floor(rand() * seconds.length)];
  return { clue: cat.clue, p1: a, p2: b };
}

// ---- Display helpers (shared by the page and the tools; they don't affect dealing) ----

// The "from X" line under a character, or '' when it would only repeat the name
// ("Shrek from Shrek", "The Iron Giant from The Iron Giant").
function fromLabel(name, deck){
  const c = deck.CHARACTERS[name];
  if(!c || !c.from) return '';
  const norm = s => s.toLowerCase().replace(/^the\s+/, '').trim();
  return norm(c.from) === norm(name) ? '' : 'from ' + c.from;
}

// The Wikipedia article title used to find the character's picture.
function wikiTitle(name, deck){
  const c = deck.CHARACTERS[name];
  return (c && c.wiki) || name;
}

// Short code for this exact deck + dealing logic, shown on the setup screen so both
// players can check their phones run the same version (a phone may still be on a
// cached copy). Keep every function that affects dealing in the `logic` list.
// Line endings are normalised so a Windows checkout shows the same code as the live site.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1: easy to read aloud
function deckCode(deck){
  const logic = [hashCode, mulberry32, shuffled, world, pickPair, deal].map(f => f.toString()).join('\n');
  let n = hashCode((JSON.stringify(deck) + '\n' + logic).replace(/\r\n?/g, '\n'));
  let code = '';
  for(let i=0; i<4; i++){
    code += CODE_ALPHABET[n % 32];
    n = Math.floor(n / 32);
  }
  return code;
}

const GAME = { hashCode, deal, deckCode, world, fromLabel, wikiTitle };
if (typeof module !== 'undefined') module.exports = GAME;
