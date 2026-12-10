# Project: Card Sorting Lessons (Bubble Sort, then Merge Sort)

## Purpose
An interactive web lesson that teaches bubble sort, then merge sort, using a
hand of 8 playing cards sorted by rank. It will be hosted on GitHub Pages and
reviewed by a hiring team on laptops and phones, so it must load quickly and
work on both.

## Audience and learning goals
- Learners are beginners to algorithms. They already know how to sort a hand
  of cards by intuition.
- Each screen teaches one idea. Learners act (compare, swap, merge) rather than
  watch. Wrong moves get a one-sentence explanation and a retry.
- Counters for comparisons and swaps count correct moves only, so learners can
  later see why merge sort scales better.
- Fixed starting hand: 7, 3, 9, 2, 8, 4, 1, 6. Ace is low (1). Use spades as the suit
  for all cards in the first lesson. Suits never affect the sort.
- Show a short note on the page that Aces are low.

## Tech
- Plain HTML, CSS, and JavaScript. No frameworks, no libraries, no build step,
  no external network requests.
- It must work when index.html is opened by double-clicking it AND when served
  from GitHub Pages. Because of that, use ordinary script tags, not ES modules.
- Structure:
  - index.html
  - css/styles.css
  - js/logic/   (sorting logic, no page code)
  - js/ui/      (drawing cards, handling clicks, showing feedback)
  - art/cards/  (the card images, plus the art license file)
  - tests/      (tests for the logic files)

## Architecture rules
- Sorting logic lives in js/logic/ in plain JavaScript with no reference to
  the page (no document, window, or DOM). It takes a list of ranks and reports
  the next expected step (compare positions i and i+1, swap or not, pass
  complete, sort complete).
- Logic files must run both in the browser (via script tag) and in Node (for
  tests). Use a small pattern at the bottom of each file that exports to Node
  only when a module system is present.
- UI files ask the logic what the correct answer is. They never contain
  sorting logic.
- Keep files small, with a one-line comment at the top of each saying its job.

## Art rules (strict)
- The art is a human-made CC0 set of 64x64 pixel PNG files: 52 cards, a blank
  card, two jokers, and a card back.
- NEVER generate, edit, rename, move, or replace image files. NEVER create
  substitute art. Treat art/cards/ as read-only.
- Map rank to filename in ONE small lookup file in js/ui/. The real file names
  are in art/cards/ (for example card_spades_07.png and card_spades_A.png);
  read them from the folder.
- If an image is missing or fails to load, show a plain rectangle with the
  rank as text instead.
- Keep pixel art crisp: use image-rendering: pixelated, and scale only by whole
  numbers (1x = 64px, 2x = 128px, and so on). Never use fractional sizes.
- Every card image needs alt text such as "7 of spades".
- Highlights, selection, and sorted states are drawn with CSS borders or glows
  around the same image, not with extra art.
- The visible card inside each 64x64 image is a fixed size, measured from the
  Kenney art: 42px wide by 60px tall, starting 11px from the left and 2px
  from the top. This is identical in every card image. These four numbers are
  constants in js/ui/card-metrics.js and nowhere else. Highlight wrappers use
  them (times the current whole-number scale). Do not measure images at
  runtime, do not write a script to generate these values, and do not copy
  the numbers into other files. If the art ever changes, I will update the
  constants myself.

## Layout rules
- Landscape and wide screens: all 8 cards in one row.
- Portrait on narrow screens: two rows of 4 cards.
- Use CSS media queries to switch between them. Do not try to lock or force
  the screen orientation.
- In portrait only, show a small, dismissible one-line hint: rotating the
  phone shows all eight cards in one row. The hint must be easy to ignore.
- Choose the whole-number card scale from the available width. Cards stay at
  least 64px wide so tap targets stay usable.
- No hover-only interactions. Everything must work by touch and by keyboard.
- Buttons are real <button> elements. Feedback messages go in an area that
  screen readers announce (aria-live).
- Test layouts at about 360px, 600px, 900px, and 1200px wide.

## Testing
- Tests use Node's built-in test runner, no extra packages.
- Cover: the fixed hand, an already sorted hand, a reverse-ordered hand.
- Run the tests after every logic change and report the result. If I need to
  install anything to run them, tell me before doing anything else.
- Expected results for the fixed hand (7, 3, 9, 2, 8, 4, 1, 6), checked by
  hand with physical cards:
  - Swaps: 17
  - Passes: 7
  - Comparisons: 28 when each pass skips the already-sorted cards at the end
    (this is the version the lesson uses). 49 if passes do not shrink.
  - Tests must assert these numbers. If the logic gives different numbers,
    the logic is wrong. Do not change the expected numbers to match it.

## How to work with me
- Before writing code, read the relevant files and give me a short plan. Wait
  for my go-ahead.
- Work in small steps. One feature per session where possible.
- Do not run git commands. I handle commits myself.
- Do not add features I didn't ask for. If you think something is missing,
  tell me and let me decide.
- When you change a file, summarize what changed and why in plain language.
  Explain any JavaScript that isn't obvious, because I'm still learning it.
- If you're unsure about a requirement, ask me instead of guessing.

## Definition of done for a lesson
- Logic tests pass.
- I can play the lesson start to finish on a laptop and on a phone, in both
  orientations.
- Every wrong move shows a clear, specific explanation.
- Counters match the expected results in the Testing section.
- Images stay sharp, and no file in art/cards/ has been modified.