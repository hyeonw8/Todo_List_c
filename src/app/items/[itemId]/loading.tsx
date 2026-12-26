export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <div className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-violet-600" />
      <p className="text-slate-500">loading...</p>
    </div>
  );
}