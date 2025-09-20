import { PrismaClient } from '@prisma/client';

export const getDB = () => {
  return new PrismaClient().$extends({
    query: {
      game: {
        $allOperations: ({ model, query, args }) => {
          return query({
            ...args,
            include: {
              designers: true,
              mechanisms: true,
              expansions: true,
              expansionFor: true,
            },
          });
        },
      },
    },
  });
};
