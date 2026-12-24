// 할 일 제목, 메모, 이미지, 완료 상태 수정 및 삭제 기능 담당

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CheckListItemDetail } from '@/components/CheckListItemDetail';
import { Button } from '@/components/buttons/Button';
import { TodoContents, TodoItem } from '@/types/todos';
import { deleteTodo, editTodo, uploadImage } from '@/lib/api/api';
import { validateImage } from './validateImage';
import { TodoImageSection } from './TodoImageSection';

type TodoDetailSectionProps = {
  todo: TodoItem;
};

export const TodoDetailSection = ({ todo }: TodoDetailSectionProps) => {
  const router = useRouter();

  const [contents, setContents] = useState<TodoContents>({
    name: todo.name,
    memo: todo.memo ?? '',
    imageUrl: todo.imageUrl ?? '',
    isCompleted: todo.isCompleted,
  });
  const [isUploading, setIsUploading] = useState(false);

  // 제목, 메모, 이미지 변경 여부 확인 (완료 상태는 즉시 저장하므로 제외)
  const hasChanges =
    contents.name !== todo.name ||
    contents.memo !== (todo.memo ?? '') ||
    contents.imageUrl !== (todo.imageUrl ?? '');

  const updateField = <K extends keyof TodoContents>(
    key: K,
    value: TodoContents[K],
  ) => setContents((prev) => ({ ...prev, [key]: value }));

  const handleDelete = async (itemId: number) => {
    if (!confirm('정말 삭제하시겠어요?')) return;

    try {
      await deleteTodo(itemId);

      alert('Todo가 삭제되었어요.');
      router.replace('/'); // 삭제된 상세 페이지로 다시 돌아가지 않도록 현재 경로 대체
    } catch (error) {
      console.error(error);
      alert('Todo 삭제에 실패했어요.');
    }
  };

  const handleToggle = async () => {
    const next = !contents.isCompleted;
    updateField('isCompleted', next);

    try {
      await editTodo(todo.id, { isCompleted: next });
    } catch (error) {
      console.error(error);

      alert('Todo를 추가하는데 실패했어요.');
      updateField('isCompleted', !next);
    }
  };

  const handleAddImage = async (file: File) => {
    const errorMessage = validateImage(file);

    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    const previousUrl = contents.imageUrl;
    const previewUrl = URL.createObjectURL(file);

    // 낙관적 업데이트를 위한 처리
    updateField('imageUrl', previewUrl);
    setIsUploading(true);

    try {
      const { url } = await uploadImage(file);

      updateField('imageUrl', url);
    } catch (error) {
      console.error(error);

      updateField('imageUrl', previousUrl);
      alert('이미지 업로드에 실패했어요.');
    } finally {
      URL.revokeObjectURL(previewUrl);
      setIsUploading(false);
    }
  };

  const handleUpdated = async () => {
    if (isUploading) return;

    if (!hasChanges) {
      // 변경 없으면 저장 없이 목록으로 이동
      router.push('/');
      return;
    }

    if (!contents.name.trim()) {
      alert('할 일명은 필수입니다!');
      return;
    }

    try {
      await editTodo(todo.id, contents);

      alert('Todo가 수정되었어요.');
      router.push('/');
    } catch (error) {
      console.error(error);
      alert('Todo 수정에 실패했어요.');
    }
  };

  return (
    <div className="mx-auto flex max-w-249 flex-col gap-y-6">
      <CheckListItemDetail
        checked={contents.isCompleted}
        name={contents.name}
        onToggle={handleToggle}
        onNameChange={(name) => updateField('name', name)}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[384px_1fr]">
        <TodoImageSection
          imageUrl={contents.imageUrl}
          onImageChange={handleAddImage}
          disabled={isUploading}
        />
        <div className="relative h-77.75 overflow-hidden rounded-3xl">
          <Image src="/images/memo.png" alt="" fill className="object-cover" />
          <div className="relative flex h-full flex-col gap-y-4 py-4 pr-[10px] pl-4 text-16">
            <h2 className="text-center font-extrabold text-amber-800">Memo</h2>
            <textarea
              name="memo"
              value={contents.memo}
              onChange={(e) => updateField('memo', e.target.value)}
              aria-label="메모 내용"
              className="w-full flex-1 resize-none scrollbar-thin scrollbar-thumb-amber-200 pr-1 text-center outline-none"
            ></textarea>
          </div>
        </div>
      </div>
      <div className="mb-[139px] flex justify-center gap-x-4 lg:justify-end">
        <Button
          type="button"
          variant={hasChanges ? 'done_lime' : 'done_slate'}
          icon={<Image src="/icons/check.svg" alt="" width={16} height={16} />}
          onClick={handleUpdated}
          disabled={isUploading}
        >
          수정 완료
        </Button>
        <Button
          type="button"
          variant="delete"
          icon={<Image src="/icons/x.svg" alt="" width={16} height={16} />}
          onClick={() => handleDelete(todo.id)}
        >
          삭제하기
        </Button>
      </div>
    </div>
  );
};
