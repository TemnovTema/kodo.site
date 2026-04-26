"use client";

import { useMemo, useState } from "react";
import type { Difficulty, ScenarioDetail, SkillCategory } from "@/types/kodo";
import { scenarios } from "@/data/scenarios";
import { getPromptWorkCardCopy } from "@/data/taskFormats";
import { CategoryChip, LevelChip } from "@/components/product/chips";
import { ScenarioCard } from "@/components/ui/ScenarioCard";
import { tasksHubSurface } from "@/components/tasks/tasksHubVisual";

/** Не более трёх опций в группе «Тема» + «Все». */
const skillFilters: { id: SkillCategory | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "prompting", label: "Промптинг" },
  { id: "code-reading", label: "Чтение кода" },
];

/** Три уровня: любая + два используемых в библиотеке. */
const diffFilters: { id: Difficulty | "all"; label: string }[] = [
  { id: "all", label: "Любая сложность" },
  { id: "basic", label: "Базовый" },
  { id: "applied", label: "Начинающий" },
];

export function ScenariosTaskList({ restrictToIds }: { restrictToIds?: string[] }) {
  const [skill, setSkill] = useState<SkillCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");

  const pool = useMemo(() => {
    if (!restrictToIds?.length) return scenarios;
    const allow = new Set(restrictToIds);
    return scenarios.filter((s) => allow.has(s.id));
  }, [restrictToIds]);

  const filtered = useMemo(() => {
    const list = pool.filter((s: ScenarioDetail) => {
      if (skill !== "all" && !s.skills.includes(skill)) return false;
      if (difficulty !== "all" && s.difficulty !== difficulty) return false;
      return true;
    });
    if (!restrictToIds?.length) return list;
    const order = new Map(restrictToIds.map((id, i) => [id, i]));
    return [...list].sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));
  }, [skill, difficulty, pool, restrictToIds]);

  return (
    <>
      <div
        className={`product-section flex flex-col gap-5 ${tasksHubSurface} px-3.5 py-3.5 sm:gap-5 sm:px-4 sm:py-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6`}
        role="group"
        aria-label="Фильтры заданий"
      >
        <div className="min-w-0 lg:max-w-[min(100%,22rem)]">
          <p className="product-meta-quiet mb-2">Тема</p>
          <div className="flex flex-wrap gap-1.5">
            {skillFilters.map((f) => (
              <CategoryChip key={f.id} active={skill === f.id} onClick={() => setSkill(f.id)}>
                {f.label}
              </CategoryChip>
            ))}
          </div>
        </div>
        <div className="min-w-0 lg:max-w-[min(100%,16rem)] lg:shrink-0">
          <p className="product-meta-quiet mb-2">Сложность</p>
          <div className="flex flex-wrap gap-1.5">
            {diffFilters.map((f) => (
              <LevelChip key={f.id} active={difficulty === f.id} onClick={() => setDifficulty(f.id)}>
                {f.label}
              </LevelChip>
            ))}
          </div>
        </div>
      </div>

      <div className="product-section grid gap-4 sm:gap-5 lg:grid-cols-2">
        {filtered.map((s) => {
          const copy = getPromptWorkCardCopy(s.id);
          return (
            <ScenarioCard
              key={s.id}
              scenario={s}
              href={`/scenarios/${s.id}`}
              displayTitle={copy?.title}
              displayDescription={copy?.description}
            />
          );
        })}
        {filtered.length === 0 && <p className="product-body">Нет заданий под эти фильтры.</p>}
      </div>
    </>
  );
}
