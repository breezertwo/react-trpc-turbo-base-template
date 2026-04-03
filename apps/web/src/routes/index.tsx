import { trpc } from '@/router';
import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';

const Index = () => {
  const { data, isLoading } = useQuery(trpc.hello.get.queryOptions({ name: 'breezertwo' }));

  if (isLoading) {
    return <span className="loader" />;
  }

  return (
    <section
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: '24px 28px',
        borderRadius: 10,
        background: '#1a1a2e',
        border: '1px solid #2a2a4a',
        maxWidth: 480,
      }}
    >
      <span style={{ fontSize: 13, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>tRPC response</span>
      <span style={{ fontSize: 22, fontWeight: 600, color: '#e8e8f0' }}>{data?.message}</span>
    </section>
  );
};

export const Route = createFileRoute('/')({
  component: Index,
});
