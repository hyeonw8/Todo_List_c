import { deleteTodo, editTodo, uploadImage } from '@/lib/api/api';
import { todoKeys } from '@/queryKeys';
import { TodoContents } from '@/types/todos';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';

type UseTodoDetailMutationsProps = {
  todoId: number;
  imageUrl: string;
  updateCompleted: (isCompleted: boolean) => void;
  updateImageUrl: (imageUrl: string) => void;
};

export const useTodoDetailMutations = ({
  todoId,
  imageUrl,
  updateCompleted,
  updateImageUrl,
}: UseTodoDetailMutationsProps) => {
  const router = useRouter();

  const queryClient = useQueryClient();

  const isSubmitting = useRef(false); // 수정·삭제 중복 요청 방지
  const isToggling = useRef(false); // 체크 연타 방지

  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: todoKeys.list() });

  // 삭제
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

  const deleteItem = (id: number) => {
    if (isSubmitting.current) return;

    isSubmitting.current = true;

    deleteMutation.mutate(id);
  };

  // 수정
  const updateMutation = useMutation({
    mutationFn: (updated: TodoContents) => editTodo(todoId, updated),
    onSuccess: () => {
      invalidateList();
      alert('할 일이 수정되었어요.');
      router.push('/');
    },
    onError: (error) => {
      console.error(error);
      alert('할 일을 수정하지 못했어요.');
      isSubmitting.current = false;
    },
  });

  const updateItem = (updated: TodoContents) => {
    if (isSubmitting.current) return;

    isSubmitting.current = true;

    updateMutation.mutate(updated);
  };

  // 완료 상태 변경
  const toggleMutation = useMutation({
    mutationFn: (nextCompleted: boolean) =>
      editTodo(todoId, { isCompleted: nextCompleted }),
    onMutate: (nextCompleted) => {
      // 낙관적 업데이트
      const previousCompleted = !nextCompleted; // 토글이므로 이전 값은 반대

      updateCompleted(nextCompleted);

      return { previousCompleted };
    },
    onError: (error, _nextCompleted, context) => {
      console.error(error);

      if (context) {
        updateCompleted(context.previousCompleted);
      }

      alert('할 일 상태를 변경하지 못했어요.');
    },
    onSettled: () => {
      isToggling.current = false; // 페이지에 남으니 항상 풀기
      return invalidateList();
    },
  });

  const toggleItem = (nextCompleted: boolean) => {
    if (isToggling.current) return;

    isToggling.current = true;
    toggleMutation.mutate(nextCompleted);
  };

  // 이미지 업로드
  const uploadMutation = useMutation({
    mutationFn: uploadImage,
    onMutate: (file: File) => {
      const previousUrl = imageUrl;
      const previewUrl = URL.createObjectURL(file);
      updateImageUrl(previewUrl);
      return { previousUrl, previewUrl };
    },
    onSuccess: ({ url }) => updateImageUrl(url),
    onError: (error, _file, context) => {
      console.error(error);

      if (context) updateImageUrl(context.previousUrl);

      alert('이미지를 업로드하지 못했어요.');
    },
    onSettled: (_data, _error, _file, context) => {
      if (context) URL.revokeObjectURL(context.previewUrl);
    },
  });

  // 수정·삭제 요청 중이거나, 성공해서 페이지 이동 중인 상태
  const isSaving =
    updateMutation.isPending ||
    updateMutation.isSuccess ||
    deleteMutation.isPending ||
    deleteMutation.isSuccess;

  return {
    deleteItem,
    updateItem,
    toggleItem,
    uploadImageItem: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    isSaving,
  };
};
