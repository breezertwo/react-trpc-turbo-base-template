import { createLazyFileRoute } from '@tanstack/react-router';

function DashboardComponent() {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
      <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#e8e8f0' }}>Dashboard</h3>
    </section>
  );
}

export const Route = createLazyFileRoute('/dashboard')({
  component: DashboardComponent,
});
