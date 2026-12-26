// 할 일 추가 및 진행/완료 상태 관리

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

import { TodoInput } from '@/components/TodoInput';
import { Button } from '@/components/buttons/Button';
import { TodoList } from './TodoList';
import { addTodo, editTodo, getTodos } from '@/lib/api/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { todoKeys } from '@/queryKeys';
import { Todos } from '@/types/todos';

export const TodoSection = () => {
  const queryClient = useQueryClient();

  const [text, setText] = useState('');

  const {
    data: todos = [],
    isPending,
    isLoadingError,
    isRefetchError,
  } = useQuery({
    queryKey: todoKeys.list(),
    queryFn: getTodos,
  });

  const isSubmitting = useRef(false);
  const pendingIds = useRef(new Set<number>());

  const todoItems = todos.filter((item) => !item.isCompleted);
  const doneItems = todos.filter((item) => item.isCompleted);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  // 낙관적 업데이트 및 실패 시 복구에 사용
  const updateCompleted = (id: number, isCompleted: boolean) =>
    queryClient.setQueryData<Todos>(todoKeys.list(), (prev) =>
      prev?.map((todo) => (todo.id === id ? { ...todo, isCompleted } : todo)),
    );

  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      setText('');

      return queryClient.invalidateQueries({ queryKey: todoKeys.list() });
    },
    onError: (error) => {
      console.error(error);
      alert('할 일을 추가하지 못했어요.');
    },
    onSettled: () => {
      isSubmitting.current = false;
    },
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTodo = text.trim();

    if (!nextTodo) {
      alert('할 일을 입력해주세요.');
      return;
    }

    if (isSubmitting.current) return;

    isSubmitting.current = true;

    addMutation.mutate(nextTodo);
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

  const handleToggleTodo = (id: number) => {
    if (pendingIds.current.has(id)) return;

    const target = todos.find((todo) => todo.id === id);
    if (!target) return;

    pendingIds.current.add(id);
    toggleMutation.mutate({ id, isCompleted: !target.isCompleted });
  };

  return (
    <div className="w-full py-6">
      <form onSubmit={handleSubmit} className="flex w-full gap-x-4">
        <TodoInput value={text} onChange={handleChange} />
        <Button
          type="submit"
          variant={todos.length > 0 ? 'add_slate' : 'add_violet'}
          icon={
            <Image
              src={
                todos.length > 0
                  ? '/icons/plus-black.svg'
                  : '/icons/plus-white.svg'
              }
              alt=""
              width={16}
              height={16}
            />
          }
        >
          추가하기
        </Button>
      </form>

      {isRefetchError && (
        <p role="alert" className="mt-4 text-center text-slate-500">
          최신 목록을 불러오지 못했어요.
        </p>
      )}

      <div className="mt-[39.02px] flex w-full flex-col gap-y-12 lg:flex-row lg:gap-x-6">
        <section
          aria-labelledby="todo-heading"
          className="flex w-full min-w-0 flex-col gap-y-4"
        >
          <h2 id="todo-heading">
            <Image src="/images/todo.svg" alt="TO DO" width={101} height={36} />
          </h2>
          <TodoList
            items={todoItems}
            onToggle={handleToggleTodo}
            emptyType="todo"
            isLoading={isPending}
            isError={isLoadingError}
          />
        </section>

        <section
          aria-labelledby="done-heading"
          className="flex w-full min-w-0 flex-col gap-y-4"
        >
          <h2 id="done-heading">
            <Image src="/images/done.svg" alt="DONE" width={97} height={36} />
          </h2>
          <TodoList
            items={doneItems}
            onToggle={handleToggleTodo}
            emptyType="done"
            isLoading={isPending}
            isError={isLoadingError}
          />
        </section>
      </div>
    </div>
  );
};
