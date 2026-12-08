// Starting hands for the lessons, as lists of ranks (Ace = 1).

const Hands = {
  // Object.freeze stops other code from accidentally rearranging this list.
  FIXED_HAND: Object.freeze([7, 3, 9, 2, 8, 4, 1, 6])
};

// In Node (tests), share Hands through module.exports. In the browser there is
// no `module`, so this is skipped and Hands is simply a global.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Hands;
}
