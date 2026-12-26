import { Container } from '@/components/Container';
import { TodoSection } from '@/features/todos/TodoSection';
import { getTodos } from '@/lib/api/api';
import { todoKeys } from '@/queryKeys';
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
  noop,
} from '@tanstack/react-query';

export default async function Home() {
  const queryClient = new QueryClient();

  await queryClient
    .query({ queryKey: todoKeys.list(), queryFn: getTodos })
    .catch(noop);

  return (
    <main>
      <Container>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <TodoSection />
        </HydrationBoundary>
      </Container>
    </main>
  );
}