import { Link, Outlet, createRootRouteWithContext, useRouterState } from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import type { TRPCOptionsProxy } from '@trpc/tanstack-react-query';
import type { AppRouter } from '@api/router';
import styled from 'styled-components';

export interface RouterAppContext {
  trpc: TRPCOptionsProxy<AppRouter>;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  component: RootComponent,
});

const Navigation = styled.nav`
  display: flex;
  padding-top: 16px;
  padding-bottom: 16px;
  gap: 8px;
`;

const LinkElement = styled(Link)`
  color: black;
  background-color: #e0e0e0;
  padding: 4px;
  padding-left: 8px;
  padding-right: 8px;
  border-radius: 4px;
`;

function RootComponent() {
  const isFetching = useRouterState({ select: (s) => s.isLoading });

  return (
    <>
      <main>
        <header>
          <h3>react-trpc-monorepo-template</h3>
          {isFetching ? <span>Loading...</span> : null}
          <Navigation>
            {(
              [
                ['/', 'Home'],
                ['/dashboard', 'Dashboard'],
              ] as const
            ).map(([to, label]) => (
              <LinkElement key={to} to={to} preload="intent" activeProps={{ style: { fontWeight: 'bold', backgroundColor: '#d0d0d0' } }}>
                {label}
              </LinkElement>
            ))}
          </Navigation>
        </header>
        <Outlet />
      </main>
    </>
  );
}
