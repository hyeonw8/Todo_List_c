'use client';

import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

type ErrorProps = {
  reset: () => void;
};

export default function Error({ reset }: ErrorProps) {
  const router = useRouter();

  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-bold">할 일을 불러오지 못했어요.</h2>

      <p>잠시 후 다시 시도해주세요.</p>

      <button
        onClick={handleRetry}
        className="mt-4 cursor-pointer rounded-xl bg-violet-600 px-6 py-3 font-bold text-white hover:brightness-90"
      >
        다시 시도하기
      </button>
    </div>
  );
}
