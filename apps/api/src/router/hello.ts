import { z } from 'zod';
import { publicProcedure, router } from '../trpc.ts';

export const schema = z.object({
  name: z.string(),
});

const getHello = publicProcedure.input(schema).query(({ input }) => ({
  message: `Hello ${input.name}!`,
}));

export const helloRouter = router({
  get: getHello,
});
