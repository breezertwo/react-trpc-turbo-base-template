import { router } from '../trpc';
import { helloRouter } from '../router/hello';

export const appRouter = router({
  hello: helloRouter,
});

export type AppRouter = typeof appRouter;
