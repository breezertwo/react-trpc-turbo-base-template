import { Link, Outlet, createRootRouteWithContext, useRouterState } from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import type { TRPCOptionsProxy } from '@trpc/tanstack-react-query';
import type { AppRouter } from '@api/router';

export interface RouterAppContext {
  trpc: TRPCOptionsProxy<AppRouter>;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  component: RootComponent,
});

function RootComponent() {
  const isFetching = useRouterState({ select: (s) => s.isLoading });

  return (
    <>
      <main>
        <header>
          <h3>react-trpc-monorepo-template</h3>
          {isFetching ? <span>Loading...</span> : null}
          <nav style={{ display: 'flex', paddingTop: 16, paddingBottom: 16, gap: 8, alignItems: 'center' }}>
            {(
              [
                ['/', 'Home'],
                ['/dashboard', 'Dashboard'],
              ] as const
            ).map(([to, label]) => (
              <Link
                key={to}
                to={to}
                preload="intent"
                activeProps={{ style: { fontWeight: 'bold', backgroundColor: '#d0d0d0', padding: '4px 8px', borderRadius: 4 } }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <Outlet />
      </main>
    </>
  );
}
