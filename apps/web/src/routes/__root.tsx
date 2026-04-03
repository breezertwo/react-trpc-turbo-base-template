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
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#0f0f18',
        color: '#e8e8f0',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          padding: '0 32px',
          height: 56,
          borderBottom: '1px solid #1e1e32',
          background: '#0f0f18',
          position: 'sticky',
          top: 0,
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 14, color: '#a0a0c0', letterSpacing: '0.03em' }}>react-trpc-monorepo-template</span>
        <nav style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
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
              style={{ padding: '5px 12px', borderRadius: 6, fontSize: 14, color: '#a0a0c0', textDecoration: 'none' }}
              activeProps={{
                style: {
                  padding: '5px 12px',
                  borderRadius: 6,
                  fontSize: 14,
                  color: '#e8e8f0',
                  textDecoration: 'none',
                  background: '#1e1e32',
                  fontWeight: 600,
                },
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        {isFetching ? <span style={{ marginLeft: 'auto', fontSize: 13, color: '#555' }}>Loading…</span> : null}
      </header>
      <main style={{ padding: '48px 32px', flex: 1, overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}
