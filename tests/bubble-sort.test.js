// Tests for js/logic/bubble-sort.js: counts, wrong choices, and leaving the original hand alone.

const test = require('node:test');
const assert = require('node:assert');
const Hands = require('../js/logic/hands.js');
const BubbleSort = require('../js/logic/bubble-sort.js');

// Make the correct choice at every step until the hand is sorted.
// The step limit stops a broken lesson from looping forever.
function playCorrectly(lesson) {
  for (let step = 0; step < 1000 && !lesson.isSortComplete(); step++) {
    const result = lesson.choose(lesson.shouldSwap());
    assert.ok(result.correct, 'the correct choice should be accepted');
  }
  assert.ok(lesson.isSortComplete(), 'lesson should finish');
}

test('fixed hand: 28 comparisons, 17 swaps, 7 passes, ends sorted', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  playCorrectly(lesson);
  assert.deepStrictEqual(lesson.getCounts(), { comparisons: 28, swaps: 17, passes: 7 });
  assert.deepStrictEqual(lesson.getList(), [1, 2, 3, 4, 6, 7, 8, 9]);
  assert.deepStrictEqual(lesson.getSortedPositions(), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.strictEqual(lesson.getPair(), null);
});

test('sorted hand: 7 comparisons, 0 swaps, 1 pass', function () {
  const lesson = BubbleSort.create([1, 2, 3, 4, 6, 7, 8, 9]);
  playCorrectly(lesson);
  assert.deepStrictEqual(lesson.getCounts(), { comparisons: 7, swaps: 0, passes: 1 });
  assert.deepStrictEqual(lesson.getList(), [1, 2, 3, 4, 6, 7, 8, 9]);
});

test('reverse hand: 28 comparisons, 28 swaps, 7 passes', function () {
  const lesson = BubbleSort.create([9, 8, 7, 6, 4, 3, 2, 1]);
  playCorrectly(lesson);
  assert.deepStrictEqual(lesson.getCounts(), { comparisons: 28, swaps: 28, passes: 7 });
  assert.deepStrictEqual(lesson.getList(), [1, 2, 3, 4, 6, 7, 8, 9]);
});

test('first pass ends with 9 in its final place', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  let result;
  for (let i = 0; i < 7; i++) {
    result = lesson.choose(lesson.shouldSwap());
  }
  assert.ok(result.passComplete);
  assert.strictEqual(result.placedRank, 9);
  assert.strictEqual(result.sortComplete, false);
  assert.deepStrictEqual(lesson.getSortedPositions(), [7]);
  assert.deepStrictEqual(lesson.getPair(), [0, 1]);
});

test('wrong "don\'t swap" leaves list and counters unchanged', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  // First pair is 7 and 3, so the correct move is to swap.
  const result = lesson.choose(false);
  assert.strictEqual(result.correct, false);
  assert.strictEqual(result.explanation,
    '7 is bigger than 3, so swap them to move the bigger card right.');
  assert.deepStrictEqual(lesson.getList(), [7, 3, 9, 2, 8, 4, 1, 6]);
  assert.deepStrictEqual(lesson.getCounts(), { comparisons: 0, swaps: 0, passes: 0 });
  assert.deepStrictEqual(lesson.getPair(), [0, 1]);
});

test('wrong "swap" leaves list and counters unchanged', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  lesson.choose(true); // 7 and 3 swap: list is now 3, 7, 9, ...
  // Next pair is 7 and 9, already in order.
  const result = lesson.choose(true);
  assert.strictEqual(result.correct, false);
  assert.strictEqual(result.explanation,
    '7 is already smaller than 9, so these two are in the right order.');
  assert.deepStrictEqual(lesson.getList(), [3, 7, 9, 2, 8, 4, 1, 6]);
  assert.deepStrictEqual(lesson.getCounts(), { comparisons: 1, swaps: 1, passes: 0 });
  assert.deepStrictEqual(lesson.getPair(), [1, 2]);
});

test('explanations call rank 1 "Ace"', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  // Play correctly until the Ace is part of the pair being compared.
  while (lesson.getPair() && lesson.getList()[lesson.getPair()[1]] !== 1) {
    lesson.choose(lesson.shouldSwap());
  }
  const result = lesson.choose(false);
  assert.strictEqual(result.explanation,
    '9 is bigger than Ace, so swap them to move the bigger card right.');
});

test('the original fixed hand is not modified', function () {
  const lesson = BubbleSort.create(Hands.FIXED_HAND);
  playCorrectly(lesson);
  assert.deepStrictEqual(Hands.FIXED_HAND, [7, 3, 9, 2, 8, 4, 1, 6]);
});
