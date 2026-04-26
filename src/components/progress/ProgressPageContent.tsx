import {
  progressAttention,
  progressSkillCards,
  progressSummaryIntro,
  progressThemeRows,
} from "@/data/progressPage";

const track = "bg-kodo-blue/10";
const fill =
  "bg-gradient-to-r from-kodo-blue/55 to-kodo-blue/35 shadow-[0_0_12px_rgba(96,135,194,0.14)]";

export function ProgressPageContent() {
  return (
    <>
      <section className="product-section" aria-labelledby="progress-summary-title">
        <h2 id="progress-summary-title" className="kodo-h3 home-section-title">
          Краткая сводка
        </h2>
        <p className="kodo-p home-section-intro mt-1">
          Четыре опоры — в том же смысле, что на главной: не оценка «навсегда», а текущий срез.
        </p>
        <div className="mt-5 rounded-[18px] border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-[rgba(10,10,13,0.65)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-6">
          <dl className="grid gap-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-4">
            <div className="min-w-0">
              <dt className="kodo-meta font-medium text-kodo-fg/90">Качество промта</dt>
              <dd className="kodo-p mt-1.5">{progressSummaryIntro.promptQuality}</dd>
            </div>
            <div className="min-w-0">
              <dt className="kodo-meta font-medium text-kodo-fg/90">Чтение кода</dt>
              <dd className="kodo-p mt-1.5">{progressSummaryIntro.codeReading}</dd>
            </div>
            <div className="min-w-0">
              <dt className="kodo-meta font-medium text-kodo-fg/90">Улучшение</dt>
              <dd className="kodo-p mt-1.5">{progressSummaryIntro.improvement}</dd>
            </div>
            <div className="min-w-0">
              <dt className="kodo-meta font-medium text-kodo-fg/90">Чувство риска</dt>
              <dd className="kodo-p mt-1.5">{progressSummaryIntro.riskSense}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="product-section-lg" aria-labelledby="progress-skills-title">
        <h2 id="progress-skills-title" className="kodo-h3 home-section-title">
          По зонам навыка
        </h2>
        <p className="kodo-p home-section-intro mt-1">
          Интерпретация, уровень и один наблюдение — без лишней аналитики на экране.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {progressSkillCards.map((card) => (
            <div
              key={card.id}
              className="rounded-[18px] border border-white/[0.07] bg-gradient-to-b from-white/[0.025] to-[rgba(8,8,11,0.88)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="kodo-h3 text-kodo-fg/95">{card.title}</h3>
                <span className="kodo-meta shrink-0 tabular-nums text-kodo-muted/90">
                  {card.trend} · {card.percent}%
                </span>
              </div>
              <p className="kodo-p mt-3">{card.interpretation}</p>
              <div className={`mt-4 h-[5px] overflow-hidden rounded-full ${track}`}>
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${card.percent}%` }} />
              </div>
              <p className="kodo-meta mt-4 border-t border-white/[0.05] pt-4 leading-relaxed text-kodo-muted/95">
                {card.insight}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="product-section-lg" aria-labelledby="progress-themes-title">
        <h2 id="progress-themes-title" className="kodo-h3 home-section-title">
          Темы сценариев
        </h2>
        <p className="kodo-p home-section-intro mt-1">
          Где чаще всего был фокус в последних проходах — условное распределение внимания.
        </p>
        <div className="mt-6 max-w-xl space-y-4">
          {progressThemeRows.map((row) => (
            <div key={row.id}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="kodo-meta font-medium text-kodo-fg/90">{row.label}</span>
                <span className="kodo-meta tabular-nums text-kodo-muted/85">{row.weightPercent}%</span>
              </div>
              <div className={`mt-2 h-[5px] overflow-hidden rounded-full ${track}`}>
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${row.weightPercent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="product-section-lg pb-2" aria-labelledby="progress-attention-title">
        <h2 id="progress-attention-title" className="kodo-h3 home-section-title">
          {progressAttention.title}
        </h2>
        <p className="kodo-p home-section-intro mt-1">{progressAttention.lead}</p>
        <div className="mt-6 max-w-2xl rounded-[18px] border border-kodo-purple/20 bg-kodo-purple/[0.06] p-5 sm:p-6">
          <ul className="kodo-p space-y-3 leading-relaxed">
            {progressAttention.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kodo-purple/60" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
