import Image from 'next/image';
import Link from 'next/link';

type CheckListProps = {
  id: number;
  checked: boolean;
  text: string;
  onToggle: () => void;
};

export const CheckListItem = ({
  id,
  checked,
  text,
  onToggle,
}: CheckListProps) => {
  return (
    <div
      className={`text-16 flex h-12.5 w-full items-center rounded-[27px] border-2 border-slate-900 ${checked ? 'bg-violet-100' : 'bg-white'}`}
    >
      <div className="ml-3 flex items-center gap-x-4">
        <button
          type="button"
          onClick={onToggle}
          aria-label={checked ? '할 일 완료 취소' : '할 일 완료'}
          aria-pressed={checked}
          className="cursor-pointer hover:brightness-90"
        >
          <Image
            src={
              checked
                ? '/icons/checkbox-check.svg'
                : '/icons/checkbox-noncheck.svg'
            }
            alt=""
            width={32}
            height={32}
          />
        </button>
        <Link href={`/todos/${id}`} className="h-full flex-1 cursor-pointer">
          <span
            className={
              checked ? 'text-slate-800 line-through' : 'text-slate-800'
            }
          >
            {text}
          </span>
        </Link>
      </div>
    </div>
  );
};
