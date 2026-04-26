import Link from "next/link";
import type { Difficulty } from "@/types/kodo";
import { DifficultyLevelChip } from "@/components/product/chips";
import { tasksHubMetaChip } from "@/components/tasks/tasksHubVisual";

/**
 * Карточка задачи формата «код» — тот же каркас, что у {@link ScenarioCard}:
 * заголовок + уровень, лид, теги, футер (тема · время), CTA по hover.
 */
export function CodingTaskResourceCard({
  href,
  title,
  description,
  tags,
  topicLine,
  timeMinutes,
  difficulty,
}: {
  href: string;
  title: string;
  description: string;
  tags: string[];
  topicLine: string;
  timeMinutes: number;
  difficulty: Difficulty;
}) {
  const toneClass =
    "transition hover:border-kodo-blue/32 hover:shadow-[0_14px_42px_rgba(0,0,0,0.34)]";

  return (
    <Link href={href} className={`group product-card-resource flex flex-col ${toneClass}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="kodo-h3 leading-snug tracking-tight text-kodo-fg">{title}</h3>
        <DifficultyLevelChip difficulty={difficulty} />
      </div>
      <p className="kodo-card-copy mt-2 line-clamp-3">{description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className={tasksHubMetaChip}>
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.05] pt-3.5 product-meta">
        <span className="truncate">{topicLine}</span>
        <span className="shrink-0 tabular-nums">~{timeMinutes} мин</span>
      </div>
      <span className="kodo-p mt-3 font-medium text-kodo-blue/90 opacity-0 transition group-hover:opacity-100">
        Открыть →
      </span>
    </Link>
  );
}
