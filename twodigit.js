/*
 * MnożenieMax, one-digit × two-digit numbers (docs/two-digit-times.md): the
 * cards, the steps of a sum, and the sheet of the test ("Sprawdzian").
 *
 * A card is a family of sums: a multiplier with a tens digit, such as
 * 7 × 7_ (7 × 71 to 7 × 79), id '7x7_'. Each time it is shown, the ones
 * digit is drawn at random. While the card is being learned, the sum is
 * asked in steps: 7 × 70, 7 × 8, then 490 + 56.
 *
 * The test is a sheet like the one Sommenmaker.nl makes for school: rows of
 * 20 sums, the first number 1 to 10 and the second 1 to 100, both at
 * random. At school each row of 20 gets 2 minutes.
 *
 * Works in the browser (window.TWO_DIGIT) and in Node
 * (require('./twodigit.js')).
 */
(function (root) {
  'use strict';

  const MULTIPLIERS = [2, 3, 4, 5, 6, 7, 8, 9];
  const TENS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const ONES = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  // Times for the rating of a two-digit card (seconds), and the time limit
  // to start typing. 8 seconds is the pace of the test: in 2 minutes a row
  // has about 9 quick sums and 11 two-digit ones.
  const FAST_SECONDS = 8;
  const SLOW_SECONDS = 20;
  const ANSWER_TIME = 30;

  // Anki's ratings, as in srs.js.
  const AGAIN = 1;
  const HARD = 2;
  const GOOD = 3;

  const id = (a, t) => a + 'x' + t + '_';

  // { a, t } of a two-digit card, or null for another card (a fact).
  function parse(cardId) {
    const m = /^(\d+)x(\d)_$/.exec(cardId);
    return m ? { a: Number(m[1]), t: Number(m[2]) } : null;
  }

  // The second number of a sum of card a × t_: tens digit t, the ones drawn
  // from 1 to 9, never `last` (the sum shown last of this card).
  function draw(t, last, rng = Math.random) {
    const choices = ONES.map((u) => t * 10 + u).filter((b) => b !== last);
    return choices[Math.floor(rng() * choices.length)];
  }

  // The steps of a × b: a × the tens, a × the ones, and the two added.
  //   { x, y, op: '×' or '+', value }
  function steps(a, b) {
    const tens = b - (b % 10);
    const ones = b % 10;
    return [
      { x: a, y: tens, op: '×', value: a * tens },
      { x: a, y: ones, op: '×', value: a * ones },
      { x: a * tens, y: a * ones, op: '+', value: a * b },
    ];
  }

  // The facts the cards of multiplier a build on: a × 1 to a × 9.
  const needs = (a) => ONES.map((u) => a + 'x' + u);

  // A fact counts as learned once it has left its first learning steps.
  const learned = (card) => !!card && (card.type === 'review' || card.type === 'relearning');

  // Whether the new cards of multiplier a may come: all the facts they build
  // on are learned. cards: the cards by id.
  const ready = (a, cards) => needs(a).every((f) => learned(cards[f]));

  // The rating of an answer to a two-digit card, from the rating its
  // time and rightness give (SRS.autoGrade with FAST_SECONDS and
  // SLOW_SECONDS). how:
  //   steps: the sum was asked in steps (while learning): at best Good
  //   split: the child asked for the steps: at best Hard
  //   missed: a step was answered wrong first: Again
  function rate(grade, how = {}) {
    if (how.missed) return AGAIN;
    if (how.split) return Math.min(grade, HARD);
    if (how.steps) return Math.min(grade, GOOD);
    return grade;
  }

  // ---------- the test ----------

  const ROWS = 5;
  const PER_ROW = 20;
  const BLOCK = 5;
  const ROW_SECONDS = 120;

  // A sheet of `rows` rows of PER_ROW sums [a, b].
  function sheet(rows = ROWS, rng = Math.random) {
    const pick = (n) => 1 + Math.floor(rng() * n);
    return Array.from({ length: rows }, () => Array.from({ length: PER_ROW }, () => [pick(10), pick(100)]));
  }

  // The kinds of sum on the sheet, the quick ones first.
  const KINDS = ['one', 'ten', 'fact', 'round', 'double', 'split'];
  function kind(a, b) {
    if (a === 1) return 'one'; // 1 × 93
    if (a === 10 || b === 100) return 'ten'; // 10 × 79, 6 × 100
    if (b <= 12) return 'fact'; // 7 × 8, 6 × 12
    if (b % 10 === 0) return 'round'; // 8 × 70
    if (a === 2) return 'double'; // 2 × 69
    return 'split'; // 7 × 78
  }

  // A sum answered: [a, b, typed (a number, or null when left blank), ms].
  const isRight = (s) => s[2] !== null && s[2] !== undefined && s[2] === s[0] * s[1];
  const isBlank = (s) => s[2] === null || s[2] === undefined;

  // The result of a test: rows of sums answered.
  //   { right, total, byRow: [right in each row], byKind: { kind: { right, wrong, blank } } }
  function score(rows) {
    const byKind = Object.fromEntries(KINDS.map((k) => [k, { right: 0, wrong: 0, blank: 0 }]));
    const byRow = rows.map((row) => row.filter(isRight).length);
    let total = 0;
    for (const row of rows) {
      for (const s of row) {
        total += 1;
        const k = byKind[kind(s[0], s[1])];
        if (isRight(s)) k.right += 1;
        else if (isBlank(s)) k.blank += 1;
        else k.wrong += 1;
      }
    }
    return { right: byRow.reduce((x, y) => x + y, 0), total, byRow, byKind };
  }

  const api = {
    MULTIPLIERS,
    TENS,
    FAST_SECONDS,
    SLOW_SECONDS,
    ANSWER_TIME,
    ROWS,
    PER_ROW,
    BLOCK,
    ROW_SECONDS,
    KINDS,
    id,
    parse,
    draw,
    steps,
    needs,
    ready,
    rate,
    sheet,
    kind,
    isRight,
    isBlank,
    score,
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TWO_DIGIT = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
