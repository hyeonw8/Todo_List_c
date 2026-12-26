import { CheckListItem } from '@/components/CheckListItem';
import { TodoItem } from '@/types/todos';
import { EmptyTodoList } from './EmptyTodoList';

type TodoListProps = {
  items: TodoItem[];
  onToggle: (id: number) => void;
  emptyType: 'todo' | 'done';
  isLoading?: boolean;
  isError?: boolean;
};

export const TodoList = ({
  items,
  onToggle,
  emptyType,
  isLoading,
  isError,
}: TodoListProps) => {
  if (isLoading) {
    return <p className="text-center text-slate-500">불러오는 중...</p>;
  }

  if (isError) {
    return (
      <p role="alert" className="text-center text-slate-500">
        목록을 불러오지 못했어요.
      </p>
    );
  }

  if (items.length === 0) return <EmptyTodoList type={emptyType} />;

  return (
    <ul className="flex flex-col gap-y-4">
      {items.map((item) => (
        <li key={item.id}>
          <CheckListItem
            id={item.id}
            checked={item.isCompleted}
            text={item.name}
            onToggle={() => onToggle(item.id)}
          />
        </li>
      ))}
    </ul>
  );
};
