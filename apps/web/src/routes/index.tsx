import { trpc } from '@/router';
import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-radius: 8px;
  background: #0d67ddc3;
`;

const Index = () => {
  const { data, isLoading } = useQuery(trpc.hello.get.queryOptions({ name: 'breezertwo' }));

  if (isLoading) {
    return <span className="loader" />
  }

  return (
    <Wrapper>
      <span>Response: {data?.message}</span>
    </Wrapper>
  );
};

export const Route = createFileRoute('/')({
  component: Index,
});
