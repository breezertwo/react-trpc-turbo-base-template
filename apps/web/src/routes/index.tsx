import { trpc } from '@/router';
import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';

const Index = () => {
  const { data, isLoading } = useQuery(trpc.hello.get.queryOptions({ name: 'breezertwo' }));

  if (isLoading)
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
    <section className="box">
      <span className="title">tRPC response</span>
      <span className="body">{data?.message}</span>
    </section>
  );
};

export const Route = createFileRoute('/')({
  component: Index,
});
