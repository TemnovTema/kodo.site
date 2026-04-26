import type { CodingTaskFormatId, StarterTask } from "@/data/taskFormats";
import type { SkillGain } from "@/types/kodo";

/** Compact +1-style row for the post-task completion panel. */
export type CompletionSkillRow = { skill: string; delta: number };

const FORMAT_SKILL_SEED: Record<CodingTaskFormatId, string[]> = {
  "fix-code": ["Логика", "Чтение кода", "Условия"],
  "complete-program": ["Функции", "Логика", "Реализация"],
  "implement-program": ["Реализация", "Алгоритмы", "Строки"],
};

/**
 * 2–3 skill lines for coding tasks: task tags first (most specific), then format defaults.
 * Deltas are always 1 for the restrained completion UI.
 */
export function getCodingCompletionSkillGains(task: StarterTask, format: CodingTaskFormatId): CompletionSkillRow[] {
  const ordered = [...task.tags, ...FORMAT_SKILL_SEED[format]];
  const seen = new Set<string>();
  const out: CompletionSkillRow[] = [];
  for (const skill of ordered) {
    if (seen.has(skill) || out.length >= 3) continue;
    seen.add(skill);
    out.push({ skill, delta: 1 });
  }
  return out;
}

/** Prompt-work: use authored review gains; cap at three; show as +1 each in the panel. */
export function getPromptWorkCompletionSkillGains(gains: SkillGain[]): CompletionSkillRow[] {
  return gains.slice(0, 3).map((g) => ({ skill: g.skill, delta: 1 }));
}
