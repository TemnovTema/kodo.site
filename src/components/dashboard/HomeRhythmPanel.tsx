import type { HomeRhythm } from "@/data/dashboard";

/** В колонке главной (не embedded): те же уровни, что сегменты в блоке на `/tasks`. */
const FILLED_SEGMENT =
  "bg-kodo-yellow/40 shadow-[0_0_8px_rgba(180,159,0,0.12)] ring-1 ring-kodo-yellow/16";
const EMPTY_SEGMENT = "bg-white/[0.048] ring-1 ring-white/[0.026]";

/**
 * Спутник героя на главной: те же текстовые роли, что и в карточке сценария (META / P).
 */
const embeddedShell =
  "relative flex h-full min-h-0 flex-col overflow-hidden rounded-none border-0 bg-transparent p-0 shadow-none sm:p-0";
/** Тот же спокойный контур, что блок прогресса на `/tasks`. */
const standaloneShell =
  "relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/[0.042] bg-gradient-to-b from-white/[0.034] via-white/[0.014] to-[rgba(8,8,11,0.98)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.022)] sm:p-6 xl:p-7";

export function HomeRhythmPanel({
  data,
  className = "",
  embedded = false,
}: {
  data: HomeRhythm;
  /** Например, `h-full` при встраивании в сетку «Задачи». */
  className?: string;
  /** Без отдельной «карточки»: для общего блока прогресса на хабе «Задачи». */
  embedded?: boolean;
}) {
  const { label, streakDays, streakLine, support, rhythmSegments } = data;
  const total = rhythmSegments;
  const filled = Math.min(streakDays, total);

  return (
    <aside
      className={`${embedded ? embeddedShell : standaloneShell} ${className}`.trim()}
      aria-label="Ритм занятий"
    >
      {!embedded && (
        <div
          className="pointer-events-none absolute bottom-[-18%] left-[-8%] h-[42%] w-[52%] rounded-full opacity-[0.12]"
          style={{
            background: "radial-gradient(circle, rgba(180, 159, 0, 0.08) 0%, transparent 72%)",
          }}
          aria-hidden
        />
      )}

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col">
        <p className="kodo-meta font-semibold uppercase tracking-[0.12em] text-kodo-muted/90">{label}</p>

        <div
          className={`flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 ${embedded ? "mt-2" : "mt-4"}`}
        >
          <span className="kodo-figure">{streakDays}</span>
          <span className="kodo-meta max-w-[9rem] font-medium leading-snug text-kodo-muted/88">{streakLine}</span>
        </div>

        <div className={embedded ? "mt-3" : "mt-5"} role="presentation" aria-hidden>
          <p className="kodo-meta mb-1.5 font-medium uppercase tracking-[0.1em] text-kodo-muted/55">7 дней</p>
          <div className="flex gap-1.5">
            {Array.from({ length: total }, (_, i) => {
              const active = i < filled;
              const filledClass = embedded
                ? "bg-kodo-yellow/40 shadow-[0_0_8px_rgba(180,159,0,0.12)] ring-1 ring-kodo-yellow/16"
                : FILLED_SEGMENT;
              const emptyClass = embedded ? "bg-white/[0.048] ring-1 ring-white/[0.026]" : EMPTY_SEGMENT;
              return (
                <span
                  key={i}
                  className={`h-[3px] min-w-0 flex-1 rounded-sm ${active ? filledClass : emptyClass}`}
                />
              );
            })}
          </div>
        </div>

        <p className={`kodo-p mt-auto text-kodo-muted/82 ${embedded ? "pt-3 text-[0.9375rem] leading-snug" : "pt-6"}`}>
          {support}
        </p>
      </div>
    </aside>
  );
}
