// Size of the card art and of the visible card inside it: the single source for these numbers.

// Measured once from the Kenney "Playing Cards Pack" PNGs by reading every
// pixel and finding the box of non-transparent pixels. All 56 images in the
// set (52 cards, blank card, two jokers, card back) gave the same result, so
// these values apply to every image. If the art changes, update them here.
const CardMetrics = Object.freeze({
  IMAGE_SIZE: 64,     // every PNG is 64 x 64 pixels
  VISIBLE_LEFT: 11,   // visible card starts 11px from the left edge
  VISIBLE_TOP: 2,     // ...and 2px from the top edge
  VISIBLE_WIDTH: 42,  // visible card is 42px wide
  VISIBLE_HEIGHT: 60  // ...and 60px tall
});
