// 할 일 제목, 메모, 이미지, 완료 상태 수정 및 삭제 기능 담당

'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CheckListItemDetail } from '@/components/CheckListItemDetail';
import { Button } from '@/components/buttons/Button';
import { TodoContents, TodoItem } from '@/types/todos';
import { validateImage } from './validateImage';
import { TodoImageSection } from './TodoImageSection';
import { TodoMemoSection } from './TodoMemoSection';
import { useTodoDetailMutations } from './hooks/useTodoDetailMutations';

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

  const [isLeaving, startTransition] = useTransition(); // 페이지 이동 중인지

  // 제목, 메모, 이미지 변경 여부 확인 (완료 상태는 즉시 저장하므로 제외)
  const hasChanges =
    contents.name !== todo.name ||
    contents.memo !== (todo.memo ?? '') ||
    contents.imageUrl !== (todo.imageUrl ?? '');

  const updateField = <K extends keyof TodoContents>(
    key: K,
    value: TodoContents[K],
  ) => setContents((prev) => ({ ...prev, [key]: value }));

  const {
    deleteItem,
    updateItem,
    toggleItem,
    uploadImageItem,
    isUploading,
    isSaving,
  } = useTodoDetailMutations({
    todoId: todo.id,
    imageUrl: contents.imageUrl,
    updateCompleted: (isCompleted) => updateField('isCompleted', isCompleted),
    updateImageUrl: (url) => updateField('imageUrl', url),
  });

  const handleDelete = () => {
    if (!confirm('정말 삭제하시겠어요?')) return;

    deleteItem(todo.id);
  };

  const handleUpdated = () => {
    if (isUploading) return;

    if (!hasChanges) {
      startTransition(() => router.push('/')); // 변경 없으면 저장 없이 목록으로 이동
      return;
    }

    const name = contents.name.trim();

    if (!name) {
      alert('할 일을 입력해주세요.');
      return;
    }

    updateItem({ ...contents, name });
  };

  const handleToggle = () => {
    toggleItem(!contents.isCompleted);
  };

  const handleAddImage = (file: File) => {
    const errorMessage = validateImage(file);

    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    uploadImageItem(file);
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
        <TodoMemoSection
          memo={contents.memo}
          onMemoChange={(memo) => updateField('memo', memo)}
        />
      </div>
      <div className="mb-[139px] flex flex-wrap justify-center gap-x-[11px] gap-y-3 md:gap-x-5 lg:justify-end">
        <Button
          type="button"
          variant={hasChanges ? 'done_lime' : 'done_slate'}
          icon={<Image src="/icons/check.svg" alt="" width={16} height={16} />}
          onClick={handleUpdated}
          disabled={isUploading || isSaving || isLeaving}
        >
          수정 완료
        </Button>
        <Button
          type="button"
          variant="delete"
          icon={<Image src="/icons/x.svg" alt="" width={16} height={16} />}
          onClick={handleDelete}
          disabled={isSaving || isLeaving}
        >
          삭제하기
        </Button>
      </div>
    </div>
  );
};
