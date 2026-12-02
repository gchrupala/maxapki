const test = require('node:test');
const assert = require('node:assert/strict');
const TD = require('../twodigit.js');
const SRS = require('../srs.js');

// A random number generator that gives the same numbers each run.
function seeded(seed) {
  let x = seed;
  return () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
}

test('a card is a multiplier with a tens digit', () => {
  assert.equal(TD.id(7, 7), '7x7_');
  assert.deepEqual(TD.parse('7x7_'), { a: 7, t: 7 });
  assert.equal(TD.parse('7x8'), null);
  assert.equal(TD.parse('15x7'), null);
  assert.equal(TD.MULTIPLIERS.length * TD.TENS.length, 72);
});

test('a sum of a card has its tens digit and a ones digit from 1 to 9, never the last one twice running', () => {
  const rng = seeded(7);
  const seen = new Set();
  let last = null;
  for (let i = 0; i < 500; i++) {
    const b = TD.draw(7, last, rng);
    assert.ok(b >= 71 && b <= 79, String(b));
    assert.notEqual(b, last);
    seen.add(b);
    last = b;
  }
  assert.equal(seen.size, 9);
});

test('the steps split the second number into tens and ones', () => {
  assert.deepEqual(TD.steps(7, 78), [
    { x: 7, y: 70, op: '×', value: 490 },
    { x: 7, y: 8, op: '×', value: 56 },
    { x: 490, y: 56, op: '+', value: 546 },
  ]);
  assert.deepEqual(TD.steps(5, 29).map((s) => s.value), [100, 45, 145]);
  for (const a of TD.MULTIPLIERS) {
    for (let b = 11; b <= 99; b++) {
      if (b % 10 === 0) continue;
      const s = TD.steps(a, b);
      assert.equal(s[0].value + s[1].value, a * b);
      assert.equal(s[2].value, a * b);
      assert.ok(String(a * b).length <= 3);
    }
  }
});

test('the cards of a multiplier wait until its facts a × 1 to a × 9 are learned', () => {
  const cards = {};
  for (let u = 1; u <= 9; u++) cards['7x' + u] = { type: 'review' };
  assert.ok(TD.ready(7, cards));
  cards['7x8'] = { type: 'relearning' };
  assert.ok(TD.ready(7, cards), 'a fact forgotten later still counts as learned');
  cards['7x8'] = { type: 'learning' };
  assert.ok(!TD.ready(7, cards));
  delete cards['7x8'];
  assert.ok(!TD.ready(7, cards));
  assert.ok(!TD.ready(8, cards));
});

test('the rating: steps give at best Good, Split at best Hard, a step wrong Again', () => {
  const cfg = { ...SRS.DEFAULTS, fastSeconds: TD.FAST_SECONDS, slowSeconds: TD.SLOW_SECONDS };
  const easy = SRS.autoGrade(true, 6, 'review', cfg);
  assert.equal(easy, SRS.EASY);
  assert.equal(SRS.autoGrade(true, 12, 'review', cfg), SRS.GOOD);
  assert.equal(SRS.autoGrade(true, 25, 'review', cfg), SRS.HARD);
  assert.equal(TD.rate(easy), SRS.EASY);
  assert.equal(TD.rate(easy, { steps: true }), SRS.GOOD);
  assert.equal(TD.rate(easy, { split: true }), SRS.HARD);
  assert.equal(TD.rate(SRS.HARD, { steps: true }), SRS.HARD);
  assert.equal(TD.rate(easy, { steps: true, missed: true }), SRS.AGAIN);
});

test('a sheet has rows of 20 sums, 1 to 10 times 1 to 100, with every kind', () => {
  const rng = seeded(3);
  const counts = Object.fromEntries(TD.KINDS.map((k) => [k, 0]));
  for (let n = 0; n < 50; n++) {
    const rows = TD.sheet(TD.ROWS, rng);
    assert.equal(rows.length, 5);
    for (const row of rows) {
      assert.equal(row.length, 20);
      for (const [a, b] of row) {
        assert.ok(a >= 1 && a <= 10 && b >= 1 && b <= 100);
        counts[TD.kind(a, b)] += 1;
      }
    }
  }
  for (const k of TD.KINDS) assert.ok(counts[k] > 0, k);
  // As on the school sheet, a bit more than half are 3 to 9 × a two-digit number.
  assert.ok(counts.split > 0.45 * 5000 && counts.split < 0.65 * 5000, String(counts.split));
  assert.equal(TD.sheet(1, rng).length, 1);
});

test('the kinds of sum', () => {
  assert.equal(TD.kind(1, 93), 'one');
  assert.equal(TD.kind(10, 79), 'ten');
  assert.equal(TD.kind(6, 100), 'ten');
  assert.equal(TD.kind(7, 8), 'fact');
  assert.equal(TD.kind(6, 12), 'fact');
  assert.equal(TD.kind(8, 70), 'round');
  assert.equal(TD.kind(2, 69), 'double');
  assert.equal(TD.kind(7, 78), 'split');
  assert.equal(TD.kind(5, 39), 'split');
});

test('a test is scored by row and by kind', () => {
  const rows = [
    [[7, 78, 546, 5000], [5, 29, 125, 4000], [1, 93, 93, 900], [8, 63, null, 0]],
    [[10, 100, 1000, 2000], [7, 8, 56, 1000]],
  ];
  const r = TD.score(rows);
  assert.equal(r.right, 4);
  assert.equal(r.total, 6);
  assert.deepEqual(r.byRow, [2, 2]);
  assert.deepEqual(r.byKind.split, { right: 1, wrong: 1, blank: 1 });
  assert.deepEqual(r.byKind.one, { right: 1, wrong: 0, blank: 0 });
  assert.deepEqual(r.byKind.ten, { right: 1, wrong: 0, blank: 0 });
  assert.deepEqual(r.byKind.fact, { right: 1, wrong: 0, blank: 0 });
  assert.deepEqual(r.byKind.round, { right: 0, wrong: 0, blank: 0 });
});

test('every language names the trophy cups and their shelf in the shop', () => {
  require('../i18n.js');
  const { I18N } = globalThis;
  for (const lang of I18N.LANGS) {
    const t = I18N.STRINGS[lang];
    assert.ok(t.cupShelf, lang);
    const names = ['cup85', 'cup90', 'cup95', 'cup100'].map((id) => t.trophyName(id));
    for (const name of names) assert.ok(name && !name.includes('undefined'), lang + ' ' + name);
    assert.equal(new Set(names).size, 4, lang);
    assert.ok(t.trophyName('bronze') && !t.trophyName('bronze').includes('undefined'), lang);
  }
});
