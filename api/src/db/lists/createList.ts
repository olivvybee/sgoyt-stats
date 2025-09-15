import z from 'zod';
import { getDB } from '../getDB';

export const createListSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  year: z.number().int().min(2000),
  month: z.number().int().min(1).max(12),
  theme: z.string().optional(),
  announcementPostId: z.number().int(),
  host: z.object({
    id: z.number().int(),
    username: z.string(),
  }),
});

type CreateListInput = z.infer<typeof createListSchema>;

export const createList = async (input: CreateListInput) => {
  const db = getDB();

  const list = await db.list.create({
    data: {
      id: input.id,
      name: input.name,
      year: input.year,
      month: input.month,
      theme: input.theme,
      announcementPostId: input.announcementPostId,
      host: {
        connectOrCreate: {
          where: {
            id: input.host.id,
          },
          create: {
            id: input.host.id,
            username: input.host.username,
          },
        },
      },
    },
  });

  return list;
};
