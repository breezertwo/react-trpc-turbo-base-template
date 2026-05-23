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

  if (isFetching)
    return (
      <div
        className="wrapper"
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div className="loader" />
      </div>
    );

  return (
    <div className="wrapper">
      <header>
        <span
          style={{
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          react-trpc-monorepo-template
        </span>
        <nav>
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
              className="link"
              activeProps={{
                className: 'link active',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
