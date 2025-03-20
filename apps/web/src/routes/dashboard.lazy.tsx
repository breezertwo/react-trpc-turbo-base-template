import { createLazyFileRoute } from '@tanstack/react-router';

function DashboardComponent() {
  return (
    <section>
      <h3>Dashboard</h3>
      <hr />
      <span>Hello, you!</span>
    </section>
  );
}

export const Route = createLazyFileRoute('/dashboard')({
  component: DashboardComponent,
});
