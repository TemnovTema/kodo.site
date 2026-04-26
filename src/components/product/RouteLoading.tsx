/** Placeholder при code-splitting тяжёлых клиентских экранов (без смены визуального языка). */
export function RouteLoading({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-[20px] border border-white/[0.06] bg-white/[0.02] min-h-[18rem] sm:min-h-[22rem] ${className}`}
      role="status"
      aria-busy="true"
    >
      <span className="kodo-p text-kodo-muted">Загрузка…</span>
    </div>
  );
}
