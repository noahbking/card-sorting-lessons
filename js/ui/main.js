// Starts the page: begins the bubble sort lesson and wires up the dismissible hint.

(function () {
  CardView.publishMetrics();

  BubbleLesson.start(Hands.FIXED_HAND);

  const hint = document.getElementById('layout-hint');
  document.getElementById('dismiss-hint').addEventListener('click', function () {
    hint.hidden = true;
  });
})();
