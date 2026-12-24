import Image from 'next/image';

type EmptyTodoListProps = { type: 'todo' | 'done' };

export const EmptyTodoList = ({ type }: EmptyTodoListProps) => {
  const images = {
    todo: {
      small: '/images/todo_small.svg',
      large: '/images/todo_large.svg',
    },
    done: {
      small: '/images/done_small.svg',
      large: '/images/done_large.svg',
    },
  };

  const { small, large } = images[type];

  return (
    <div className="flex flex-col items-center justify-center gap-y-6">
      <div className="flex h-60 items-end justify-center">
        <Image
          src={large}
          alt=""
          width={240}
          height={240}
          className="hidden md:block"
        />
        <Image
          src={small}
          alt=""
          width={240}
          height={240}
          className="md:hidden"
        />
      </div>
      <div className="text-center text-16 font-bold text-slate-400">
        {type === 'todo' ? (
          <>
            <p>할 일이 없어요.</p>
            <p>TODO를 새롭게 추가해주세요!</p>
          </>
        ) : (
          <>
            <p>아직 다 한 일이 없어요.</p>
            <p>해야 할 일을 체크해보세요!</p>
          </>
        )}
      </div>
    </div>
  );
};
