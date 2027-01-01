import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';

const Index = () => {
  const { trpc } = Route.useRouteContext();
  const { data } = useSuspenseQuery(trpc.hello.get.queryOptions({ name: 'breezertwo' }));

  return (
    <section className="box">
      <span className="title">tRPC response</span>
      <span className="body">{data.message}</span>
    </section>
  );
};

export const Route = createFileRoute('/')({
  loader: ({ context: { trpc, queryClient } }) =>
    queryClient.query({ ...trpc.hello.get.queryOptions({ name: 'breezertwo' }), staleTime: 'static' }),
  component: Index,
});
