// The one lookup from a card rank (1-13, Ace low) to its image file and names.

const CardImages = (function () {
  const FOLDER = 'art/cards/';
  const SUIT = 'spades';

  // The part of each filename that names the rank, e.g. card_spades_07.png.
  const FILE_RANK = {
    1: 'A', 2: '02', 3: '03', 4: '04', 5: '05', 6: '06', 7: '07',
    8: '08', 9: '09', 10: '10', 11: 'J', 12: 'Q', 13: 'K'
  };

  // Spoken names for ranks that are not plain numbers.
  const RANK_NAME = { 1: 'Ace', 11: 'Jack', 12: 'Queen', 13: 'King' };

  // Short labels for the fallback rectangle when an image fails to load.
  const RANK_LABEL = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };

  function fileFor(rank) {
    return FOLDER + 'card_' + SUIT + '_' + FILE_RANK[rank] + '.png';
  }

  // Rank on its own, e.g. "7" or "Ace".
  function rankNameFor(rank) {
    return RANK_NAME[rank] || String(rank);
  }

  // Alt text, e.g. "7 of spades" or "Ace of spades".
  function nameFor(rank) {
    return rankNameFor(rank) + ' of ' + SUIT;
  }

  function labelFor(rank) {
    return RANK_LABEL[rank] || String(rank);
  }

  return { fileFor: fileFor, nameFor: nameFor, labelFor: labelFor, rankNameFor: rankNameFor };
})();
