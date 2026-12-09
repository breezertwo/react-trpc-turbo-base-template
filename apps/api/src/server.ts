import { createExpressMiddleware } from '@trpc/server/adapters/express';
import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import { appRouter } from './router/index.ts';

// Like Express itself, treat anything that isn't explicitly production as development.
const isDev = process.env.NODE_ENV !== 'production';

function bootstrap() {
  const port = process.env.PORT || 3000;

  const app = express();

  app.use(cors());

  app.use(
    '/trpc',
    createExpressMiddleware({
      router: appRouter,
      createContext: (ctx) => ({ req: ctx.req, res: ctx.res }),
      onError: isDev
        ? ({ path, error }) => {
            console.error(`❌ tRPC failed on ${path ?? '<no-path>'}: ${error.message}`);
          }
        : undefined,
    })
  );

  if (isDev) {
    app.get('/', (_, res) => {
      res.send('<h2>Server is running!</h2>');
    });
  }

  app.listen(port, () => {
    console.log(`App listening on port: ${port}`);
  });
}

bootstrap();
