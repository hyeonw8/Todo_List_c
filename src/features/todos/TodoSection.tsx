// 할 일 추가 및 진행/완료 상태 관리

'use client';

import { useState } from 'react';
import Image from 'next/image';

import { TodoInput } from '@/components/TodoInput';
import { Button } from '@/components/buttons/Button';
import { TodoList } from './TodoList';
import { useTodosQuery } from './hooks/useTodosQuery';
import { useTodoListMutations } from './hooks/useTodoListMutations';

export const TodoSection = () => {
  const [text, setText] = useState('');

  const {
    data: todos = [],
    isPending,
    isLoadingError,
    isRefetchError,
  } = useTodosQuery();

  const todoItems = todos.filter((item) => !item.isCompleted);
  const doneItems = todos.filter((item) => item.isCompleted);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const { addTodoItem, toggleTodo } = useTodoListMutations({
    onAddSuccess: () => setText(''),
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTodo = text.trim();

    if (!nextTodo) {
      alert('할 일을 입력해주세요.');
      return;
    }

    addTodoItem(nextTodo);
  };

  const handleToggleTodo = (id: number) => {
    const target = todos.find((todo) => todo.id === id);
    if (!target) return;

    toggleTodo(id, !target.isCompleted);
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
