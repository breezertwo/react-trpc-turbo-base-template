import { z } from 'zod';

import { publicProcedure, router } from '@api/trpc';

export const schema = z.object({
  name: z.string(),
});

const getHello = publicProcedure
  .input(schema)
  .query(async ({ input }) => {
    // Simulate a long running task
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      message: `Hello ${input.name}!`,
    };
  });

export const helloRouter = router({
  get: getHello
}
);

