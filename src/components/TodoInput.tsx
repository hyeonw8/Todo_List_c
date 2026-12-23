type TodoInputProps = {
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
};

export const TodoInput = ({ value, onChange }: TodoInputProps) => {
  return (
    <div className="relative flex w-full">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1 translate-y-1 rounded-3xl bg-slate-900"
      />
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="text-16 relative h-13 w-full rounded-3xl border-2 border-slate-900 bg-slate-100 px-6 font-bold text-slate-900 placeholder:text-slate-500"
        aria-label="할 일 입력"
        placeholder="할 일을 입력해주세요"
      />
    </div>
  );
};
