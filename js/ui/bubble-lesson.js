// Runs the bubble sort lesson on the page: draws the cards, handles the two buttons, shows feedback.

const BubbleLesson = (function () {
  function start(ranks) {
    const lesson = BubbleSort.create(ranks);

    const handList = document.getElementById('hand');
    const question = document.getElementById('question');
    const passMessage = document.getElementById('pass-message');
    const explanation = document.getElementById('explanation');
    const comparisonsCount = document.getElementById('comparisons');
    const swapsCount = document.getElementById('swaps');
    const swapButton = document.getElementById('swap-button');
    const keepButton = document.getElementById('keep-button');

    // One card element per position, in the same order as the lesson's list.
    // After a swap we move these existing elements instead of building new
    // ones, so the images don't reload or flicker.
    const slots = lesson.getList().map(CardView.createCard);
    slots.forEach(function (slot) {
      handList.appendChild(slot);
    });

    let explanationTimer = null;

    // Live regions only announce text that changes. If the learner makes the
    // same wrong move twice, the sentence is identical, so we empty it first
    // and put it back a moment later to make screen readers say it again.
    function showExplanation(text) {
      clearTimeout(explanationTimer);
      explanation.textContent = '';
      explanationTimer = setTimeout(function () {
        explanation.textContent = text;
      }, 100);
    }

    function clearExplanation() {
      clearTimeout(explanationTimer);
      explanation.textContent = '';
    }

    function name(rank) {
      return CardImages.rankNameFor(rank);
    }

    // Bring the page up to date with the lesson's current state.
    function render() {
      const list = lesson.getList();
      const pair = lesson.getPair();
      const sorted = lesson.getSortedPositions();

      slots.forEach(function (slot, i) {
        // toggle(name, true/false) adds the class when true, removes it when false.
        const compared = pair !== null && (i === pair[0] || i === pair[1]);
        slot.classList.toggle('is-compared', compared);
        slot.classList.toggle('is-sorted', sorted.indexOf(i) !== -1);
      });

      const counts = lesson.getCounts();
      comparisonsCount.textContent = counts.comparisons;
      swapsCount.textContent = counts.swaps;

      if (pair) {
        question.textContent = 'Compare ' + name(list[pair[0]]) + ' and ' +
          name(list[pair[1]]) + '. Should they swap?';
      } else {
        question.textContent = 'All ' + list.length + ' cards are in order.';
      }
    }

    function handleChoice(wantsSwap) {
      const pair = lesson.getPair();
      const result = lesson.choose(wantsSwap);

      if (!result.correct) {
        // The pass message (if any) stays; the explanation appears beside it.
        showExplanation(result.explanation);
        return;
      }

      clearExplanation();
      passMessage.textContent = '';

      if (wantsSwap) {
        // Swap the two elements in our list, then re-append every slot in
        // order. appendChild on an element already on the page moves it.
        const moved = slots[pair[0]];
        slots[pair[0]] = slots[pair[1]];
        slots[pair[1]] = moved;
        slots.forEach(function (slot) {
          handList.appendChild(slot);
        });
      }

      const counts = lesson.getCounts();
      if (result.sortComplete) {
        passMessage.textContent = 'Sorted! ' + counts.comparisons + ' comparisons and ' +
          counts.swaps + ' swaps in ' + counts.passes + ' passes.';
        swapButton.disabled = true;
        keepButton.disabled = true;
      } else if (result.passComplete) {
        passMessage.textContent = 'Pass ' + counts.passes + ' done: ' +
          name(result.placedRank) + ' is the largest unsorted card, so it is now in its final place.';
      }

      render();
    }

    swapButton.addEventListener('click', function () {
      handleChoice(true);
    });
    keepButton.addEventListener('click', function () {
      handleChoice(false);
    });

    render();
  }

  return { start: start };
})();
