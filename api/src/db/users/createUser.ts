import z from 'zod';
import { getDB } from '../getDB';

export const createUserSchema = z.object({
  id: z.number().int(),
  username: z.string(),
});

type CreateUserInput = z.infer<typeof createUserSchema>;

export const createUser = async (input: CreateUserInput) => {
  const db = getDB();

  const user = await db.user.create({
    data: {
      id: input.id,
      username: input.username,
    },
  });

  return user;
};
