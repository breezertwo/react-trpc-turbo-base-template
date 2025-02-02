import { createLazyFileRoute } from '@tanstack/react-router';

import { trpc } from '@/service/trpc/trpc';

export const Route = createLazyFileRoute('/')({
  component: Index,
});

function Index() {
  const { data, isLoading } = trpc.hello.get.useQuery({ name: 'Jonas' });

  console.log('Q', data);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return <p className="text-xl">Message: {data?.message}</p>;
}
