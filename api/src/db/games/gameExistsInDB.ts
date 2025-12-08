import { getDB } from '../getDB';

export const gameExistsInDB = async (id: number) => {
  const db = getDB();

  const game = await db.game.findUnique({ where: { id } });
  return game !== null;
};
