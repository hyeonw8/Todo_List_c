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
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { todoKeys } from '@/queryKeys';

type TodoDetailSectionProps = {
  todo: TodoItem;
};

export const TodoDetailSection = ({ todo }: TodoDetailSectionProps) => {
  const router = useRouter();

  const queryClient = useQueryClient();

  const [contents, setContents] = useState<TodoContents>({
    name: todo.name,
    memo: todo.memo ?? '',
    imageUrl: todo.imageUrl ?? '',
    isCompleted: todo.isCompleted,
  });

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

  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: todoKeys.list() });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      invalidateList();

      alert('할 일이 삭제되었어요.');
      router.replace('/'); // 삭제된 상세 페이지로 다시 돌아가지 않도록 현재 경로 대체
    },
    onError: (error) => {
      console.error(error);
      alert('할 일을 삭제하지 못했어요.');
      isSubmitting.current = false; // 실패했을 때만 다시 허용
    },
  });

  const handleDelete = () => {
    if (isSubmitting.current) return;

    if (!confirm('정말 삭제하시겠어요?')) return;

    isSubmitting.current = true;

    deleteMutation.mutate(todo.id);
  };

  const toggleMutation = useMutation({
    mutationFn: (isCompleted: boolean) => editTodo(todo.id, { isCompleted }),
    onMutate: (isCompleted) => {
      // 낙관적 업데이트
      const previousCompleted = contents.isCompleted;

      updateField('isCompleted', isCompleted);

      return { previousCompleted };
    },
    onError: (error, _isCompleted, context) => {
      console.error(error);

      if (context) {
        updateField('isCompleted', context.previousCompleted);
      }

      alert('할 일 상태를 변경하지 못했어요.');
    },
    onSettled: () => {
      isToggling.current = false; // 페이지에 남으니 항상 풀기
      return invalidateList();
    },
  });

  const handleToggle = () => {
    if (isToggling.current) return;

    isToggling.current = true;
    toggleMutation.mutate(!contents.isCompleted);
  };

  const uploadImgMutation = useMutation({
    mutationFn: uploadImage,
    onMutate: (file: File) => {
      const previousUrl = contents.imageUrl;
      const previewUrl = URL.createObjectURL(file);

      updateField('imageUrl', previewUrl); // 낙관적 업데이트를 위한 처리

      return { previousUrl, previewUrl }; // 아래 콜백에서 context로 받음
    },
    onSuccess: ({ url }) => updateField('imageUrl', url),
    onError: (error, _file, context) => {
      console.error(error);
      if (context) updateField('imageUrl', context.previousUrl); // 원래 이미지로 복구

      alert('이미지를 업로드하지 못했어요.');
    },
    onSettled: (_data, _error, _file, context) => {
      if (context) URL.revokeObjectURL(context.previewUrl); // 미리보기 메모리 해제
    },
  });

  const isUploading = uploadImgMutation.isPending;

  const handleAddImage = (file: File) => {
    const errorMessage = validateImage(file);

    if (errorMessage) {
      alert(errorMessage);
      return;
    }

    uploadImgMutation.mutate(file);
  };

  const updateMutation = useMutation({
    mutationFn: (updated: TodoContents) => editTodo(todo.id, updated),
    onSuccess: () => {
      invalidateList();
      alert('할 일이 수정되었어요.');
      router.push('/');
    },
    onError: (error) => {
      console.error(error);
      alert('할 일을 수정하지 못했어요.');
      isSubmitting.current = false; // 실패했을 때만 다시 허용
    },
  });

  const handleUpdated = () => {
    if (isUploading || isSubmitting.current) return;

    if (!hasChanges) {
      router.push('/'); // 변경 없으면 저장 없이 목록으로 이동
      return;
    }

    const name = contents.name.trim();

    if (!name) {
      alert('할 일을 입력해주세요.');
      return;
    }

    isSubmitting.current = true;

    updateMutation.mutate({ ...contents, name }); // 폼 전체를 저장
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
          onClick={handleDelete}
        >
          삭제하기
        </Button>
      </div>
    </div>
  );
};
