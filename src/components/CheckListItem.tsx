import Image from 'next/image';
import Link from 'next/link';

type CheckListProps = {
  id: number;
  checked: boolean;
  text: string;
  onToggle: () => void;
};

export const CheckListItem = ({
  id: itemId,
  checked,
  text,
  onToggle,
}: CheckListProps) => {
  return (
    <div
      className={`flex h-12.5 w-full items-center rounded-[27px] border-2 border-slate-900 text-16 ${checked ? 'bg-violet-100' : 'bg-white'}`}
    >
      <div className="flex w-full min-w-0 items-center gap-x-4 px-3">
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
        <Link
          href={`/items/${itemId}`}
          className="flex h-full min-w-0 flex-1 cursor-pointer"
        >
          <span
            className={`truncate text-slate-800 ${
              checked ? 'line-through' : ''
            }`}
          >
            {text}
          </span>
        </Link>
      </div>
    </div>
  );
};
