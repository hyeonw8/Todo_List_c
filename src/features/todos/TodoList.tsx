import { CheckListItem } from '@/components/CheckListItem';
import { TodoItem } from '@/types/todos';
import { EmptyTodoList } from './EmptyTodoList';

type TodoListProps = {
  items: TodoItem[];
  onToggle: (id: number) => void;
  emptyType: 'todo' | 'done';
};

export const TodoList = ({ items, onToggle, emptyType }: TodoListProps) => {
  if (items.length === 0)
    return <EmptyTodoList type={emptyType} />;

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
