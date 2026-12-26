// 상세 데이터는 페이지 진입 시 서버에서 조회하고,
// 수정 및 삭제 후에는 페이지를 이동하므로 기존 방식을 유지

import { TodoDetailSection } from '@/features/todos/TodoDetailSection';
import { getDetailTodo } from '@/lib/api/api';
import { notFound } from 'next/navigation';

type DetailProps = {
  params: Promise<{
    itemId: string;
  }>;
};

export default async function Detail({ params }: DetailProps) {
  const { itemId } = await params;
  const id = Number(itemId);

  // 숫자가 아닌 주소는 API를 호출하지 않고 404
  if (!Number.isInteger(id)) {
    notFound();
  }

  const todo = await getDetailTodo(id);

  if (!todo) {
    notFound();
  }

  return (
    <main className="flex min-h-[calc(100vh-60px)] justify-center lg:px-6">
      {/* 흰 배경이 화면을 꽉 채워야 해서 Container를 쓰지 않음 */}
      <div className="mx-auto w-full max-w-300 bg-white px-4 pt-6 md:px-6 lg:px-25.5">
        <TodoDetailSection todo={todo} />
      </div>
    </main>
  );
}
