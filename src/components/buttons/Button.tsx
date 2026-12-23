type ButtonProps = {
  type: 'button' | 'submit';
  variant: 'add_slate' | 'add_violet' | 'delete' | 'done_slate' | 'done_lime';
  children: React.ReactNode;
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};

export const Button = ({
  type,
  variant,
  children,
  icon,
  onClick,
  disabled = false,
}: ButtonProps) => {
  const baseStyle =
    'relative h-13 w-[52px] md:w-[164.35px] rounded-3xl flex gap-x-1 justify-center items-center border-2 border-slate-900 font-bold text-16 cursor-pointer hover:brightness-90';

  const variantStyle = {
    add_slate: 'bg-slate-200 text-slate-900',
    add_violet: 'bg-violet-600 text-white',
    delete: 'bg-rose-500 text-white',
    done_slate: 'bg-slate-200 text-slate-900',
    done_lime: 'bg-lime-300 text-slate-900',
  };

  return (
    <div className="relative flex shrink-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1 translate-y-1 rounded-3xl bg-slate-900"
      />

      <button
        type={type}
        className={`${baseStyle} ${variantStyle[variant]}`}
        onClick={onClick}
        disabled={disabled}
      >
        {icon}
        <span className="sr-only md:not-sr-only">{children}</span>
      </button>
    </div>
  );
};
