import { getDB } from '../getDB';

export const getUserByUsername = async (username: string) => {
  const db = getDB();

  const user = await db.user.findFirst({
    where: {
      username: {
        equals: username,
      },
    },
  });

  return user;
};
