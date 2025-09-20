import { getDB } from '../getDB';
import { Prisma } from '@prisma/client';

export const updateGameFromBGG = async (input: BGGGame) => {
  const db = getDB();

  const name =
    input.name.find((name) => name.type === 'primary') || input.name[0];

  const expansionForIds = input.link
    .filter((link) => link.type === 'boardgameexpansion' && link.inbound)
    .map((link) => link.id);

  const designers = input.link.filter(
    (link) => link.type === 'boardgamedesigner'
  );

  const mechanisms = input.link.filter(
    (link) => link.type === 'boardgamemechanic'
  );

  const newData: Prisma.GameCreateInput & Prisma.GameUpdateInput = {
    id: input.id,
    name: name.value,
    year: input.yearpublished.value,
    imageUrl: input.image,
    minPlayers: input.minplayers.value,
    maxPlayers: input.maxplayers.value,
    expansionFor: {
      connect: expansionForIds.map((id) => ({ id })),
    },
    designers: {
      connectOrCreate: designers.map((designer) => ({
        where: { id: designer.id },
        create: {
          id: designer.id,
          name: designer.value,
        },
      })),
    },
    mechanisms: {
      connectOrCreate: mechanisms.map((mechanism) => ({
        where: { id: mechanism.id },
        create: {
          id: mechanism.id,
          name: mechanism.value,
        },
      })),
    },
  };

  const game = await db.game.upsert({
    where: { id: input.id },
    create: newData,
    update: newData,
  });

  return game;
};
