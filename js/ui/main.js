// Starts the page: draws the starting hand and wires up the dismissible hint.

(function () {
  CardView.publishMetrics();

  const handList = document.getElementById('hand');
  Hands.FIXED_HAND.forEach(function (rank) {
    handList.appendChild(CardView.createCard(rank));
  });

  const hint = document.getElementById('layout-hint');
  document.getElementById('dismiss-hint').addEventListener('click', function () {
    hint.hidden = true;
  });
})();
