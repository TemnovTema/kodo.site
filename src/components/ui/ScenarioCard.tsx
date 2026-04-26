import Link from "next/link";
import type { ScenarioSummary } from "@/types/kodo";
import { SkillCategoryChip, DifficultyLevelChip } from "@/components/product/chips";

export function ScenarioCard({
  scenario,
  href,
  tone = "default",
  displayTitle,
  displayDescription,
}: {
  scenario: ScenarioSummary;
  href: string;
  /** secondary — тише основной рекомендации, без конкуренции с hero */
  tone?: "default" | "secondary";
  /** Переопределение заголовка/лида для списков формата «Работа с промтом» */
  displayTitle?: string;
  displayDescription?: string;
}) {
  const toneClass =
    tone === "secondary"
      ? "border-white/[0.065] opacity-[0.93] shadow-[inset_0_1px_0_rgba(255,255,255,0.028)] transition hover:opacity-[0.99] hover:border-kodo-blue/26 hover:shadow-[0_10px_32px_rgba(0,0,0,0.28)]"
      : "transition hover:border-kodo-blue/32 hover:shadow-[0_14px_42px_rgba(0,0,0,0.34)]";

  const title = displayTitle ?? scenario.title;
  const description = displayDescription ?? scenario.description;

  return (
    <Link href={href} className={`group product-card-resource flex flex-col ${toneClass}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="kodo-h3 leading-snug tracking-tight text-kodo-fg">{title}</h3>
        <DifficultyLevelChip difficulty={scenario.difficulty} />
      </div>
      <p className="kodo-card-copy mt-2 line-clamp-3">{description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {scenario.skills.map((s) => (
          <SkillCategoryChip key={s} skill={s} />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.05] pt-3.5 product-meta">
        <span className="truncate">{scenario.projectType}</span>
        <span className="shrink-0 tabular-nums">~{scenario.timeMinutes} мин</span>
      </div>
      <span className="kodo-p mt-3 font-medium text-kodo-blue/90 opacity-0 transition group-hover:opacity-100">
        Открыть →
      </span>
    </Link>
  );
}
