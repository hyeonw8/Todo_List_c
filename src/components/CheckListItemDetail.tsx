import Image from 'next/image';

type CheckListProps = {
  checked: boolean;
  name: string;
  onToggle: () => void;
  onNameChange: (name: string) => void;
};

export const CheckListItemDetail = ({
  checked,
  name,
  onToggle,
  onNameChange,
}: CheckListProps) => {
  return (
    <div
      className={`flex h-16 w-full items-center justify-center gap-x-4 rounded-3xl border-2 border-slate-900 px-4 ${
        checked ? 'bg-violet-200' : 'bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="shrink-0 cursor-pointer"
        role="checkbox"
        aria-checked={checked}
        aria-label="완료 여부"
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
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        aria-label="할 일 제목"
        className="field-sizing-content max-w-full min-w-0 bg-transparent text-20 font-bold text-slate-900 underline outline-none"
      />
    </div>
  );
};
