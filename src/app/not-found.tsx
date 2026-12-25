import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
      <h1 className="text-7xl font-extrabold text-violet-600">
        404
      </h1>

      <p className="text-lg font-bold">
        페이지를 찾을 수 없습니다.
      </p>

      <p className="text-sm text-slate-500">
        요청하신 페이지가 존재하지 않거나 이동되었어요.
      </p>

      <Link
        href="/"
        className="mt-4 rounded-xl bg-violet-600 px-6 py-3 font-bold text-white hover:brightness-90"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}