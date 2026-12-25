import Image from 'next/image';

type TodoMemoSectionProps = {
  memo: string;
  onMemoChange: (memo: string) => void;
};
export const TodoMemoSection = ({
  memo,
  onMemoChange,
}: TodoMemoSectionProps) => {
  return (
    <div className="relative h-77.75 overflow-hidden rounded-3xl">
      <Image src="/images/memo.png" alt="" fill className="object-fill" />
      <div className="relative flex h-full flex-col gap-y-4 py-4 pr-[10px] pl-4 text-16">
        <h2 className="text-center font-extrabold text-amber-800">Memo</h2>
        <label className="flex min-h-0 flex-1 cursor-text flex-col justify-center">
          <textarea
            name="memo"
            value={memo}
            onChange={(e) => onMemoChange(e.target.value)}
            aria-label="메모 내용"
            className="field-sizing-content max-h-full w-full resize-none scrollbar-thin scrollbar-thumb-amber-200 pr-1 text-center outline-none"
          />
        </label>
      </div>
    </div>
  );
};
