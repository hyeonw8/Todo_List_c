import Image from 'next/image';

type CheckListProps = {
  checked: boolean;
  text: string;
};

export const CheckListItemDetail = ({ checked, text }: CheckListProps) => {
  return (
    <div
      className={`flex h-16 w-full items-center justify-center gap-x-4 rounded-3xl border-2 border-slate-900 text-20 font-bold text-slate-900 underline ${
        checked ? 'bg-violet-200' : 'bg-white'
      }`}
    >
      <Image
        src={
          checked ? '/icons/checkbox-check.svg' : '/icons/checkbox-noncheck.svg'
        }
        alt=""
        width={32}
        height={32}
      />
      <span>{text}</span>
    </div>
  );
};
