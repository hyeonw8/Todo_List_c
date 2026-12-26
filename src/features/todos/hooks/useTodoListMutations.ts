import { addTodo, editTodo } from '@/lib/api/api';
import { todoKeys } from '@/queryKeys';
import { Todos } from '@/types/todos';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';

type UseTodoListMutationsProps = {
  onAddSuccess: () => void;
};

export const useTodoListMutations = ({
  onAddSuccess,
}: UseTodoListMutationsProps) => {
  const queryClient = useQueryClient();

  const isSubmitting = useRef(false);
  const pendingIds = useRef(new Set<number>());

  // 낙관적 업데이트 및 실패 시 복구에 사용
  const updateCompleted = (id: number, isCompleted: boolean) =>
    queryClient.setQueryData<Todos>(todoKeys.list(), (prev) =>
      prev?.map((todo) => (todo.id === id ? { ...todo, isCompleted } : todo)),
    );

  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      onAddSuccess();
      return queryClient.invalidateQueries({
        queryKey: todoKeys.list(),
      });
    },
    onError: (error) => {
      console.error(error);
      alert('할 일을 추가하지 못했어요.');
    },
    onSettled: () => {
      isSubmitting.current = false;
    },
  });

  const addTodoItem = (text: string) => {
    if (isSubmitting.current) return;

    isSubmitting.current = true;
    addMutation.mutate(text);
  };

  const toggleMutation = useMutation({
    mutationFn: ({ id, isCompleted }: { id: number; isCompleted: boolean }) =>
      editTodo(id, { isCompleted }),
    onMutate: async ({ id, isCompleted }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.list() });

      const previousTodos = queryClient.getQueryData<Todos>(todoKeys.list());

      updateCompleted(id, isCompleted); // 응답 전에 화면 먼저 변경

      return { previousTodos };
    },
    onError: (error, _variables, context) => {
      console.error(error);
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.list(), context.previousTodos);
      }
      alert('할 일 상태를 변경하지 못했어요.');
    },
    onSettled: (_data, _error, { id }) => {
      pendingIds.current.delete(id);

      return queryClient.invalidateQueries({ queryKey: todoKeys.list() });
    },
  });

  const toggleTodo = (id: number, isCompleted: boolean) => {
    if (pendingIds.current.has(id)) return;

    pendingIds.current.add(id);
    toggleMutation.mutate({ id, isCompleted });
  };

  return {
    addTodoItem,
    toggleTodo,
  };
};
