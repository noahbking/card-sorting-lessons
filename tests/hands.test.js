// Tests for js/logic/hands.js: the fixed starting hand.

const test = require('node:test');
const assert = require('node:assert');
const Hands = require('../js/logic/hands.js');

test('fixed hand is 7, 3, 9, 2, 8, 4, 1, 6', function () {
  assert.deepStrictEqual(Hands.FIXED_HAND, [7, 3, 9, 2, 8, 4, 1, 6]);
});

test('fixed hand cannot be changed by accident', function () {
  assert.ok(Object.isFrozen(Hands.FIXED_HAND));
});
