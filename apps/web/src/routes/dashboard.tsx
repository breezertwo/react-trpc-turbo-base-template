import { createFileRoute } from '@tanstack/react-router';

function DashboardComponent() {
  return (
    <section>
      <h3>Dashboard</h3>
    </section>
  );
}

export const Route = createFileRoute('/dashboard')({
  component: DashboardComponent,
});
