'use client';

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-bold">Todo를 불러오지 못했어요.</h2>

      <p>잠시 후 다시 시도해주세요.</p>

      <button
        onClick={() => reset()}
        className="mt-4 rounded-xl bg-violet-600 px-6 py-3 font-bold text-white hover:brightness-90 cursor-pointer"
      >
        다시 시도하기
      </button>
    </div>
  );
}
