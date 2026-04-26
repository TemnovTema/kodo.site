"use client";

import Link from "next/link";
import type { CompletionSkillRow } from "@/lib/taskCompletionRewards";
import {
  taskPrimaryCta,
  taskSecondaryCta,
  taskTertiaryCta,
  tasksHubMetaChip,
  tasksHubSurface,
} from "@/components/tasks/tasksHubVisual";

export type TaskCompletionAction = {
  href: string;
  label: string;
};

type Props = {
  eyebrow?: string;
  title?: string;
  supportLine: string;
  skillSectionTitle?: string;
  skillGains: CompletionSkillRow[];
  primary: TaskCompletionAction;
  secondary: TaskCompletionAction;
  tertiary?: TaskCompletionAction;
  className?: string;
};

export function TaskCompletionPanel({
  eyebrow = "Статус",
  title = "Пройдено",
  supportLine,
  skillSectionTitle = "+ к навыкам",
  skillGains,
  primary,
  secondary,
  tertiary,
  className = "",
}: Props) {
  return (
    <div className={[tasksHubSurface, "p-6 sm:p-8", className].join(" ")}>
      <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-[1.65rem]">{title}</h2>
      <p className="kodo-p mt-2.5 max-w-xl text-kodo-muted/90">{supportLine}</p>

      <div className="mt-7 border-t border-white/[0.06] pt-7">
        <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{skillSectionTitle}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {skillGains.map((g) => (
            <li key={g.skill} className={`${tasksHubMetaChip} gap-2`}>
              <span>{g.skill}</span>
              <span className="font-semibold tabular-nums text-kodo-green/88">+{g.delta}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Link href={primary.href} className={`${taskPrimaryCta} w-full min-h-[2.5rem] sm:w-auto`}>
          {primary.label}
        </Link>
        <Link href={secondary.href} className={`${taskSecondaryCta} w-full min-h-[2.5rem] bg-white/[0.02] sm:w-auto`}>
          {secondary.label}
        </Link>
        {tertiary && (
          <Link href={tertiary.href} className={taskTertiaryCta}>
            {tertiary.label}
          </Link>
        )}
      </div>
    </div>
  );
}
