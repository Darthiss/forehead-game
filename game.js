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

// Deal one round: the shared clue plus both players' characters.
// Player 1 IS p1 (their screen shows p2); Player 2 IS p2 (their screen shows p1).
function deal(seed, round, deck){
  const key = seed.trim().toLowerCase() + '-' + round;
  const group = deck.GROUPS[hashCode(key) % deck.GROUPS.length];
  const pair = group.pairs[hashCode(key + '-pair') % group.pairs.length];
  return { clue: group.clue, p1: pair[0], p2: pair[1] };
}

// The world a character belongs to, for keeping pairs apart: `u`, else `from`.
// u: false means no world (real animals), so every such character is its own world.
function world(name, deck){
  const c = deck.CHARACTERS[name];
  if(c.u === false) return '\u0000' + name;
  return c.u || c.from;
}

// Short code for this exact deck + dealing logic, shown on the setup screen so both
// players can check their phones run the same version (a phone may still be on a
// cached copy). Keep every function that affects dealing in the `logic` list.
// Line endings are normalised so a Windows checkout shows the same code as the live site.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1: easy to read aloud
function deckCode(deck){
  const logic = [hashCode, deal].map(f => f.toString()).join('\n');
  let n = hashCode((JSON.stringify(deck) + '\n' + logic).replace(/\r\n?/g, '\n'));
  let code = '';
  for(let i=0; i<4; i++){
    code += CODE_ALPHABET[n % 32];
    n = Math.floor(n / 32);
  }
  return code;
}

const GAME = { hashCode, deal, deckCode, world };
if (typeof module !== 'undefined') module.exports = GAME;
