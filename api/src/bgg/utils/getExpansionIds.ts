export const getExpansionIds = (game: BGGGame) =>
  game.link
    .filter((link) => link.type === 'boardgameexpansion' && link.inbound)
    .map((link) => link.id);
