import { TodoDetailSection } from '@/features/todos/TodoDetailSection';
import { getDetailTodo } from '@/lib/api/api';

type DetailProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Detail({ params }: DetailProps) {
  const { id } = await params;
  const todo = await getDetailTodo(Number(id));

  return (
    <main className="flex min-h-[calc(100vh-60px)] justify-center bg-gray-50">
      <div className="mx-auto w-full max-w-300 bg-white pt-6 px-4 md:px-6 lg:px-25.5">
        <TodoDetailSection todo={todo} />
      </div>
    </main>
  );
}
