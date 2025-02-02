import { RouterProvider, createRouter } from '@tanstack/react-router';

import './index.css';
import { routeTree } from './routeTree.gen';
import { TRPCProvider } from './service/trpc';

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return (
    <TRPCProvider>
      <RouterProvider router={router} />
    </TRPCProvider>
  );
}
