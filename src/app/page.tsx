import { Container } from '@/components/Container';
import { TodoSection } from '@/features/todos/TodoSection';
import { getTodos } from '@/lib/api/api';

export default async function Home() {
  const todos = await getTodos();

  return (
    <main>
      <Container>
        <TodoSection initialData={todos} />
      </Container>
    </main>
  );
}
