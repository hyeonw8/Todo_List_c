import { TodoSection } from '@/features/todos/TodoSection';
import { getTodos } from '@/lib/api/api';

export default async function Home() {
  const todos = await getTodos();

  return (
    <main className="mx-auto w-full max-w-300"> 
      <TodoSection initialData={todos} />
    </main>
  );
}
