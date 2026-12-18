#!/usr/bin/env node
// Check that every character's picture lookup works: the page asks Wikipedia's
// REST summary API for wikiTitle(name) and shows its thumbnail.
//
//   node tools/check-images.js                  every character in CHARACTERS
//   node tools/check-images.js Hiccup Nemo      just these characters
//   node tools/check-images.js "Some Title"     any other argument is tried as a raw article title
//   node tools/check-images.js --all            also list the characters that are fine
//   node tools/check-images.js --fresh          ignore the cache and look everything up again
//
// MISSING (no picture will show): not found, disambiguation page, or no thumbnail.
// CHECK (a picture shows, but maybe the wrong one): the title redirected elsewhere.
// Exit code 1 when anything is MISSING. Needs network access.
//
// Wikipedia rate-limits clients, so requests are spaced out, Retry-After is honoured,
// and answers are cached per title in tools/.cache/images.json (git-ignored).

const fs = require('fs');
const path = require('path');
const DECK = require('../deck.js');
const { wikiTitle } = require('../game.js');

const args = process.argv.slice(2);
const showAll = args.includes('--all');
const fresh = args.includes('--fresh');
const names = args.filter(a => !a.startsWith('--'));
const CACHE_FILE = path.join(__dirname, '.cache', 'images.json');
const cache = !fresh && fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) : {};
const saveCache = () => {
  fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 1));
};
const targets = (names.length ? names : Object.keys(DECK.CHARACTERS)).map(n =>
  DECK.CHARACTERS[n] ? { name: n, title: wikiTitle(n, DECK) } : { name: null, title: n });

const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = t => t.replace(/_/g, ' ').trim().toLowerCase();

// Returns { kind, why?, thumb? } plus `transient: true` for answers not worth caching.
async function lookup(title) {
  const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title);
  let last = 'network error';
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'Accept': 'application/json', 'User-Agent': 'image-check-script/1.0' } });
      if (res.status === 404) return { kind: 'MISSING', why: 'no such article' };
      if (res.status === 429 || res.status >= 500) {
        const wait = Math.min(120, Number(res.headers.get('retry-after')) || 10 * (attempt + 1));
        last = res.status === 429 ? 'rate-limited by Wikipedia (try again later)' : `HTTP ${res.status}`;
        process.stderr.write(`  (${last}; waiting ${wait}s)\n`);
        await sleep(wait * 1000);
        continue;
      }
      if (!res.ok) return { kind: 'MISSING', why: `HTTP ${res.status}` };
      const data = await res.json();
      if (data.type === 'disambiguation') return { kind: 'MISSING', why: 'disambiguation page' };
      if (!data.thumbnail) return { kind: 'MISSING', why: `"${data.title}" has no picture` };
      if (norm(data.title) !== norm(title)) return { kind: 'CHECK', why: `redirects to "${data.title}"`, thumb: data.thumbnail.source };
      return { kind: 'OK', thumb: data.thumbnail.source };
    } catch (e) {
      last = 'network error: ' + ((e.cause && e.cause.code) || e.message);
      await sleep(2000 * (attempt + 1));
    }
  }
  return { kind: 'MISSING', why: last, transient: true };
}

(async () => {
  const counts = { OK: 0, CHECK: 0, MISSING: 0 };
  let fetched = 0;
  for (const t of targets) {
    let r = cache[t.title];
    if (!r) {
      if (fetched++) await sleep(700);
      r = await lookup(t.title);
      if (!r.transient) { cache[t.title] = r; saveCache(); }
    }
    counts[r.kind]++;
    const who = t.name ? (t.name === t.title ? t.name : `${t.name} → "${t.title}"`) : `"${t.title}"`;
    if (r.kind !== 'OK' || showAll) {
      const file = r.thumb ? '  [' + decodeURIComponent(r.thumb.split('/').pop().split('?')[0]).slice(0, 60) + ']' : '';
      console.log(`${r.kind.padEnd(7)} ${who}${r.why ? ': ' + r.why : ''}${file}`);
    }
  }
  console.log(`\n${targets.length} checked (${fetched} looked up, ${targets.length - fetched} from cache): ` +
    `${counts.OK} OK, ${counts.CHECK} to check, ${counts.MISSING} missing`);
  process.exitCode = counts.MISSING ? 1 : 0;
})();
