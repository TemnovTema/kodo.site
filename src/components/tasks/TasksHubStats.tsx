import { HomeRhythmPanel } from "@/components/dashboard/HomeRhythmPanel";
import { homeRhythm } from "@/data/dashboard";
import { tasksHubStats } from "@/data/tasksHubStats";

/** Только хаб «Задачи»: мягче контур, ближе к тоновым поверхностям лаборатории (без общего tasksHubVisual). */
const tasksProgressShell =
  "ui-radius-lg border border-white/[0.042] bg-gradient-to-b from-white/[0.034] via-white/[0.014] to-[rgba(8,8,11,0.98)] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.022)] sm:p-4 xl:p-5 2xl:p-6";

export function TasksHubStats() {
  const s = tasksHubStats;
  return (
    <section className="product-section !mt-3 sm:!mt-4" aria-label="Ваш прогресс">
      <div className={tasksProgressShell}>
        <div className="flex flex-col gap-0 lg:flex-row lg:items-stretch">
          <div className="flex flex-col sm:flex-row lg:w-[min(100%,22rem)] lg:flex-col lg:shrink-0 xl:w-[min(100%,24rem)]">
            <div className="flex-1 border-b border-white/[0.028] px-1 py-2.5 sm:border-b-0 sm:border-r sm:px-2.5 sm:py-3 lg:border-b lg:border-r-0 lg:px-3 xl:px-3.5 xl:py-3.5">
              <p className="product-meta-quiet text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">Решено</p>
              <p className="mt-1.5 text-xl font-semibold tabular-nums tracking-tight text-kodo-fg/95 sm:text-[1.45rem] xl:text-[1.6rem]">
                {s.solvedLabel}
              </p>
            </div>
            <div className="flex-1 px-1 py-2.5 sm:px-2.5 sm:py-3 lg:px-3 xl:px-3.5 xl:py-3.5">
              <p className="product-meta-quiet text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">Уровень</p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight text-kodo-fg/95 sm:text-xl xl:text-[1.3rem]">
                {s.levelLabel}
              </p>
            </div>
          </div>
          <div className="min-w-0 flex-1 border-t border-white/[0.028] pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-2 xl:pl-5">
            <HomeRhythmPanel data={homeRhythm} className="min-h-[6.5rem] lg:min-h-0 xl:min-h-[7.25rem]" embedded />
          </div>
        </div>
      </div>
    </section>
  );
}
