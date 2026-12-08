// Builds the page element for one card, and passes the card sizes on to the CSS.

const CardView = (function () {
  // Copy the numbers from CardMetrics into CSS variables on <html>, so the
  // stylesheet can use them without keeping its own copy of the numbers.
  function publishMetrics() {
    const style = document.documentElement.style;
    style.setProperty('--image-size', CardMetrics.IMAGE_SIZE);
    style.setProperty('--visible-left', CardMetrics.VISIBLE_LEFT);
    style.setProperty('--visible-top', CardMetrics.VISIBLE_TOP);
    style.setProperty('--visible-width', CardMetrics.VISIBLE_WIDTH);
    style.setProperty('--visible-height', CardMetrics.VISIBLE_HEIGHT);
  }

  // Structure: <li class="card-slot">          (full 64px square, keeps spacing)
  //              <div class="card-face">        (sized to the visible card; highlights go here)
  //                <img class="card-img">       (the art, shifted so the card fills the face)
  function createCard(rank) {
    const slot = document.createElement('li');
    slot.className = 'card-slot';

    const face = document.createElement('div');
    face.className = 'card-face';

    const img = document.createElement('img');
    img.className = 'card-img';
    img.alt = CardImages.nameFor(rank);
    img.draggable = false;

    // Set up the error handler before setting src, so a fast failure is not missed.
    img.addEventListener('error', function () {
      showFallback(face, rank);
    });
    img.src = CardImages.fileFor(rank);

    face.appendChild(img);
    slot.appendChild(face);
    return slot;
  }

  // Replace the broken image with a plain rectangle showing the rank.
  function showFallback(face, rank) {
    face.textContent = '';
    face.classList.add('card-fallback');
    // role="img" + aria-label lets screen readers read it like the image's alt text.
    face.setAttribute('role', 'img');
    face.setAttribute('aria-label', CardImages.nameFor(rank));
    face.textContent = CardImages.labelFor(rank);
  }

  return { publishMetrics: publishMetrics, createCard: createCard };
})();
