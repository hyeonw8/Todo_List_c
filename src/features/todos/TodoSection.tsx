// 할 일 추가 및 진행/완료 상태 관리

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

import { TodoInput } from '@/components/TodoInput';
import { Button } from '@/components/buttons/Button';
import { Todos } from '@/types/todos';
import { TodoList } from './TodoList';
import { addTodo, editTodo } from '@/lib/api/api';

type TodoSectionProps = {
  initialData: Todos;
};

export const TodoSection = ({ initialData }: TodoSectionProps) => {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState(initialData);

  const isSubmitting = useRef(false);
  const pendingIds = useRef(new Set<number>());

  const todoItems = todos.filter((item) => !item.isCompleted);
  const doneItems = todos.filter((item) => item.isCompleted);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTodo = text.trim();

    if (!nextTodo) {
      alert('할 일을 입력해주세요.');
      return;
    }

    if (isSubmitting.current) return;

    isSubmitting.current = true;

    try {
      const newTodo = await addTodo(nextTodo);

      setTodos((prev) => [newTodo, ...prev]);
      setText('');
    } catch (error) {
      console.error(error);
      alert('할 일을 추가하지 못했어요.');
    } finally {
      isSubmitting.current = false;
    }
  };

  const handleToggleTodo = async (id: number) => {
    if (pendingIds.current.has(id)) return;

    const target = todos.find((todo) => todo.id === id);
    if (!target) return;

    pendingIds.current.add(id);

    const next = !target.isCompleted;

    // 서버 응답을 기다리지 않고 UI 상태를 먼저 변경
    const updateCompleted = (isCompleted: boolean) =>
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, isCompleted } : todo)),
      );

    updateCompleted(next);

    try {
      await editTodo(id, { isCompleted: next });
    } catch (error) {
      console.error(error);

      alert('할 일 상태를 변경하지 못했어요.');
      // 서버 요청 실패 시 기존 상태로 복구
      updateCompleted(!next);
    } finally {
      pendingIds.current.delete(id);
    }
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
          />
        </section>
      </div>
    </div>
  );
};
