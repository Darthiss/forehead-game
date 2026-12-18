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

const GAME = { hashCode, deal };
if (typeof module !== 'undefined') module.exports = GAME;
