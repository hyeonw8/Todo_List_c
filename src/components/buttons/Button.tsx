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
    'relative h-13 rounded-3xl flex gap-x-1 justify-center items-center border-2 border-slate-900 font-bold text-16 cursor-pointer hover:brightness-90 disabled:cursor-not-allowed';

  const variantStyle = {
    add_slate: {
      button: 'bg-slate-200 text-slate-900 w-13 md:w-[164.35px]',
      label: 'sr-only md:not-sr-only',
    },
    add_violet: {
      button: 'bg-violet-600 text-white w-13 md:w-[164.35px]',
      label: 'sr-only md:not-sr-only',
    },
    delete: {
      button: 'bg-rose-500 text-white w-[164.35px]',
      label: '',
    },
    done_slate: {
      button: 'bg-slate-200 text-slate-900 w-[164.35px]',
      label: '',
    },
    done_lime: {
      button: 'bg-lime-300 text-slate-900 w-[164.35px]',
      label: '',
    },
  };

  const { button: buttonStyle, label: labelStyle } = variantStyle[variant];

  return (
    <div className="relative inline-flex shrink-0 has-disabled:opacity-50">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1 translate-y-1 rounded-3xl bg-slate-900"
      />

      <button
        type={type}
        className={`${baseStyle} ${buttonStyle}`}
        onClick={onClick}
        disabled={disabled}
      >
        {icon}
        <span className={labelStyle}>{children}</span>
      </button>
    </div>
  );
};
