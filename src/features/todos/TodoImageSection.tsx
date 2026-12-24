import { IconButton } from '@/components/buttons/IconButton';
import Image from 'next/image';

type TodoImageSectionProps = {
  imageUrl: string;
  onImageChange: (file: File) => void;
  disabled?: boolean;
};

export const TodoImageSection = ({
  imageUrl,
  onImageChange,
  disabled
}: TodoImageSectionProps) => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[384px_1fr]">
      <div
        className={`relative h-77.75 overflow-hidden rounded-3xl ${
          imageUrl ? '' : 'border-2 border-dashed border-slate-300 bg-slate-50'
        }`}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt="첨부한 이미지"
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Image
              src="/icons/attach-image.svg"
              alt=""
              width={64}
              height={64}
            />
          </div>
        )}
        <IconButton
          variant={imageUrl ? 'edit' : 'add'}
          ariaLabel={imageUrl ? '이미지 수정' : '이미지 추가'}
          onSelect={onImageChange}
          className="absolute right-4 bottom-4"
          disabled={disabled}
        />
      </div>
    </div>
  );
};
