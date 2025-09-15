import { getDB } from '../getDB';

export const getListById = async (id: number) => {
  const db = getDB();

  const list = await db.list.findUnique({ where: { id } });

  return list;
};
