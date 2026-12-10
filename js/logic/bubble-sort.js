// Bubble sort as a step-by-step lesson: says which pair to compare next and checks the learner's choices.

const BubbleSort = (function () {
  // Spoken names for ranks that are not plain numbers (Ace is low, so it is 1).
  const RANK_NAME = { 1: 'Ace', 11: 'Jack', 12: 'Queen', 13: 'King' };

  function rankName(rank) {
    return RANK_NAME[rank] || String(rank);
  }

  // One plain sentence saying why the learner's choice was wrong.
  function explainWrongChoice(left, right) {
    if (left === right) {
      return 'These two are the same rank, so there\'s no need to swap.';
    }
    if (left < right) {
      return rankName(left) + ' is already smaller than ' + rankName(right) +
        ', so these two are in the right order.';
    }
    return rankName(left) + ' is bigger than ' + rankName(right) +
      ', so swap them to move the bigger card right.';
  }

  // Start a lesson on a hand of ranks. The lesson keeps its own copy, so the
  // hand passed in is never changed.
  function create(startRanks) {
    const list = startRanks.slice(); // slice() with no arguments makes a copy

    let index = 0;               // left position of the pair being compared
    let end = list.length - 1;   // last unsorted position; cards after it are sorted
    let swappedThisPass = false;
    let done = list.length < 2;  // 0 or 1 cards are already sorted

    let comparisons = 0;
    let swaps = 0;
    let passes = 0;

    function getList() {
      return list.slice();
    }

    // The two positions being compared, e.g. [0, 1], or null when sorted.
    function getPair() {
      return done ? null : [index, index + 1];
    }

    // Positions whose cards are in their final place.
    function getSortedPositions() {
      const sorted = [];
      const firstSorted = done ? 0 : end + 1;
      for (let i = firstSorted; i < list.length; i++) {
        sorted.push(i);
      }
      return sorted;
    }

    // True if the correct move for the current pair is to swap.
    function shouldSwap() {
      return !done && list[index] > list[index + 1];
    }

    function isSortComplete() {
      return done;
    }

    function getCounts() {
      return { comparisons: comparisons, swaps: swaps, passes: passes };
    }

    // The learner chooses to swap (true) or not swap (false) the current pair.
    // A wrong choice changes nothing. A correct choice is counted and the
    // lesson moves on to the next pair.
    // `placedRank` is the card that reached its final place when a pass ends.
    function choose(wantsSwap) {
      const result = {
        correct: false,
        explanation: '',
        passComplete: false,
        placedRank: null,
        sortComplete: done
      };
      if (done) {
        return result;
      }

      const left = list[index];
      const right = list[index + 1];
      if (Boolean(wantsSwap) !== shouldSwap()) {
        result.explanation = explainWrongChoice(left, right);
        return result;
      }

      result.correct = true;
      comparisons++;
      if (wantsSwap) {
        list[index] = right;
        list[index + 1] = left;
        swaps++;
        swappedThisPass = true;
      }
      index++;

      // The pass ends once the pair has reached the last unsorted position.
      // The card now at `end` is the largest unsorted card, so it is final.
      if (index === end) {
        passes++;
        result.passComplete = true;
        result.placedRank = list[end];
        end--;
        // No swaps means everything was already in order. One unsorted card
        // left means it must be the smallest, so it is in place too.
        if (!swappedThisPass || end === 0) {
          done = true;
        }
        index = 0;
        swappedThisPass = false;
      }

      result.sortComplete = done;
      return result;
    }

    return {
      getList: getList,
      getPair: getPair,
      getSortedPositions: getSortedPositions,
      shouldSwap: shouldSwap,
      isSortComplete: isSortComplete,
      getCounts: getCounts,
      choose: choose
    };
  }

  return { create: create };
})();

// In Node (tests), share BubbleSort through module.exports. In the browser there
// is no `module`, so this is skipped and BubbleSort is simply a global.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BubbleSort;
}
