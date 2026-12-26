// 할 일 제목, 메모, 이미지, 완료 상태 수정 및 삭제 기능 담당

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { CheckListItemDetail } from '@/components/CheckListItemDetail';
import { Button } from '@/components/buttons/Button';
import { TodoContents, TodoItem } from '@/types/todos';
import { deleteTodo, editTodo, uploadImage } from '@/lib/api/api';
import { validateImage } from './validateImage';
import { TodoImageSection } from './TodoImageSection';
import { TodoMemoSection } from './TodoMemoSection';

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

  const isSubmitting = useRef(false); // 수정·삭제 중복 요청 방지
  const isToggling = useRef(false); // 체크 연타 방지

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
    if (isSubmitting.current) return;

    if (!confirm('정말 삭제하시겠어요?')) return;

    isSubmitting.current = true;

    try {
      await deleteTodo(itemId);

      alert('할 일이 삭제되었어요.');
      router.replace('/'); // 삭제된 상세 페이지로 다시 돌아가지 않도록 현재 경로 대체
    } catch (error) {
      console.error(error);
      alert('할 일을 삭제하지 못했어요.');
      isSubmitting.current = false; // 실패했을 때만 다시 허용
    }
  };

  const handleToggle = async () => {
    if (isToggling.current) return;
    isToggling.current = true;

    const next = !contents.isCompleted;
    updateField('isCompleted', next);

    try {
      await editTodo(todo.id, { isCompleted: next });
    } catch (error) {
      console.error(error);

      alert('할 일 상태를 변경하지 못했어요.');
      updateField('isCompleted', !next);
    } finally {
      isToggling.current = false; // 페이지에 남으니 항상 풀기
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
      alert('이미지를 업로드하지 못했어요.');
    } finally {
      URL.revokeObjectURL(previewUrl);
      setIsUploading(false);
    }
  };

  const handleUpdated = async () => {
    if (isUploading || isSubmitting.current) return;

    if (!hasChanges) {
      // 변경 없으면 저장 없이 목록으로 이동
      router.push('/');
      return;
    }

    if (!contents.name.trim()) {
      alert('할 일을 입력해주세요.');
      return;
    }

    isSubmitting.current = true;

    try {
      await editTodo(todo.id, { ...contents, name: contents.name.trim() });

      alert('할 일이 수정되었어요.');
      router.push('/');
    } catch (error) {
      console.error(error);
      alert('할 일을 수정하지 못했어요.');
      isSubmitting.current = false;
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
