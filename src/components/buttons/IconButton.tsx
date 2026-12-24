import Image from 'next/image';

type IconButtonProps = {
  variant: 'add' | 'edit';
  onSelect: (file: File) => void;
  ariaLabel: string;
  className?: string;
  disabled?: boolean;
};

export const IconButton = ({
  variant,
  onSelect,
  ariaLabel,
  className,
  disabled = false,
}: IconButtonProps) => {
  const baseStyle =
    'w-16 h-16 rounded-full flex items-center justify-center absolute right-4 bottom-4';
  const variantStyle = {
    add: 'bg-slate-200 hover:bg-slate-300',
    edit: 'bg-slate-900/50 hover:bg-slate-900/80 border-2 border-slate-900',
  };

  const iconSrc = {
    add: '/icons/plus-slate.svg',
    edit: '/icons/edit.svg',
  };

  return (
    <label
      className={`${baseStyle} ${variantStyle[variant]} ${
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
      } ${className}`}
    >
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelect(file);
          e.target.value = ''; // 같은 파일을 다시 선택해도 change가 발생하게
        }}
      />
      <Image src={iconSrc[variant]} alt="" width={24} height={24} />
    </label>
  );
};
