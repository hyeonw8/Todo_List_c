import Image from 'next/image';

type IconButtonProps = {
  variant: 'add' | 'edit';
  onClick: () => void;
  ariaLabel: string;
  children?: React.ReactNode;
  disabled?: boolean;
};

export const IconButton = ({
  variant,
  onClick,
  ariaLabel,
  disabled = false,
  children,
}: IconButtonProps) => {
  const baseStyle = 'w-16 h-16 rounded-full flex items-center justify-center';
  const variantStyle = {
    add: 'bg-slate-200 hover:bg-slate-300 cursor-pointer',
    edit: 'bg-slate-900/50 hover:bg-slate-900/80 border-2 border-slate-900 cursor-pointer',
  };

  const iconSrc = {
    add: '/icons/plus-slate.svg',
    edit: '/icons/edit.svg',
  };

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${baseStyle} ${variantStyle[variant]}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      <Image src={iconSrc[variant]} alt="" width={24} height={24}></Image>
    </button>
  );
};
