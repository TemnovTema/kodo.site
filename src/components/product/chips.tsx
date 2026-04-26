import type { Difficulty, SkillCategory } from "@/types/kodo";
import { skillLabels } from "@/data/scenarios";

/**
 * Фильтры категорий — заметнее нейтрального текста, но тише статуса и цветных навыков на карточках.
 */
export function CategoryChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const base =
    "kodo-meta ui-radius-pill text-nowrap px-3 py-1.5 font-medium tracking-tight transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px";
  const state = active
    ? "border border-kodo-blue/30 bg-kodo-blue/[0.12] text-kodo-fg shadow-[0_0_10px_rgba(96,135,194,0.04)]"
    : "ui-surface-control text-kodo-muted/88 hover:border-white/[0.08] hover:bg-white/[0.038] hover:text-kodo-fg/95";
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} ${state}`}>
        {children}
      </button>
    );
  }
  return <span className={`${base} ${state}`}>{children}</span>;
}

/**
 * Уровни сложности в фильтрах — спокойный контур, активный = брендовый синий.
 */
export function LevelChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const base =
    "kodo-meta ui-radius-pill text-nowrap border px-3 py-1.5 font-medium tracking-tight transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px";
  const state = active
    ? "border-kodo-blue/30 bg-kodo-blue/[0.12] text-kodo-fg shadow-[0_0_10px_rgba(96,135,194,0.04)]"
    : "ui-surface-control text-kodo-muted/88 hover:border-kodo-blue/18 hover:text-kodo-fg/95";
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} ${state}`}>
        {children}
      </button>
    );
  }
  return <span className={`${base} ${state}`}>{children}</span>;
}

/** Статус сценария — самый заметный из чипов (флагман и т.д.) */
export function StatusLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="kodo-meta ui-radius-pill inline-flex text-nowrap border border-kodo-blue/28 bg-kodo-blue/[0.1] px-2.5 py-0.5 font-semibold uppercase tracking-[0.13em] text-kodo-blue/95 shadow-[0_0_10px_rgba(96,135,194,0.06)]">
      {children}
    </span>
  );
}

const skillTone: Record<
  SkillCategory,
  { border: string; text: string; bg: string }
> = {
  prompting: { border: "border-kodo-purple/35", text: "text-kodo-purple", bg: "bg-kodo-purple/12" },
  "code-reading": { border: "border-kodo-blue/35", text: "text-kodo-blue", bg: "bg-kodo-blue/12" },
  risk: { border: "border-kodo-yellow/35", text: "text-kodo-yellow", bg: "bg-kodo-yellow/10" },
  security: { border: "border-kodo-yellow/35", text: "text-kodo-yellow", bg: "bg-kodo-yellow/10" },
  architecture: { border: "border-kodo-blue/35", text: "text-kodo-blue", bg: "bg-kodo-blue/12" },
  improvement: { border: "border-kodo-green/35", text: "text-kodo-green", bg: "bg-kodo-green/12" },
  structure: { border: "border-kodo-blue/35", text: "text-kodo-blue", bg: "bg-kodo-blue/12" },
};

const skillToneSoft: Record<SkillCategory, { border: string; text: string; bg: string }> = {
  prompting: { border: "border-kodo-purple/22", text: "text-kodo-purple/90", bg: "bg-kodo-purple/[0.07]" },
  "code-reading": { border: "border-kodo-blue/22", text: "text-kodo-blue/90", bg: "bg-kodo-blue/[0.07]" },
  risk: { border: "border-kodo-yellow/22", text: "text-kodo-yellow/90", bg: "bg-kodo-yellow/[0.06]" },
  security: { border: "border-kodo-yellow/22", text: "text-kodo-yellow/90", bg: "bg-kodo-yellow/[0.06]" },
  architecture: { border: "border-kodo-blue/22", text: "text-kodo-blue/90", bg: "bg-kodo-blue/[0.07]" },
  improvement: { border: "border-kodo-green/22", text: "text-kodo-green/90", bg: "bg-kodo-green/[0.07]" },
  structure: { border: "border-kodo-blue/22", text: "text-kodo-blue/90", bg: "bg-kodo-blue/[0.07]" },
};

/** Навыки на карточке сценария: цвет сохраняем, громкость ниже чем у StatusLabel */
export function SkillCategoryChip({
  skill,
  className = "",
  emphasis = "soft",
}: {
  skill: SkillCategory;
  className?: string;
  emphasis?: "soft" | "strong";
}) {
  const t = emphasis === "strong" ? skillTone[skill] : skillToneSoft[skill];
  return (
    <span
      className={`kodo-meta inline-flex items-center text-nowrap rounded-full border px-2.5 py-0.5 font-medium ${t.border} ${t.text} ${t.bg} ${className}`}
    >
      {skillLabels[skill] ?? skill}
    </span>
  );
}

const difficultyTone: Record<Difficulty, { label: string; border: string; text: string; bg: string }> = {
  basic: {
    label: "Базовый",
    border: "border-kodo-green/40",
    text: "text-kodo-green",
    bg: "bg-kodo-green/12",
  },
  applied: {
    label: "Начинающий",
    border: "border-kodo-blue/40",
    text: "text-kodo-blue",
    bg: "bg-kodo-blue/12",
  },
  production: {
    label: "Продакшен",
    border: "border-kodo-yellow/40",
    text: "text-kodo-yellow",
    bg: "bg-kodo-yellow/11",
  },
};

const difficultyDot: Record<Difficulty, string> = {
  basic: "bg-kodo-green",
  applied: "bg-kodo-blue",
  production: "bg-kodo-yellow",
};

/** Уровень: на карточке — вторичный, с цветовой меткой-точкой; strong — полноцветный чип */
export function DifficultyLevelChip({
  difficulty,
  emphasis = "soft",
}: {
  difficulty: Difficulty;
  emphasis?: "soft" | "strong";
}) {
  if (emphasis === "strong") {
    const m = difficultyTone[difficulty];
    return (
      <span
        className={`kodo-meta inline-flex text-nowrap rounded-full border px-2 py-0.5 font-medium ${m.border} ${m.text} ${m.bg}`}
      >
        {m.label}
      </span>
    );
  }
  const label = difficultyTone[difficulty].label;
  return (
    <span className="kodo-meta ui-radius-pill inline-flex items-center gap-1.5 text-nowrap ui-surface-control px-2 py-0.5 font-medium text-kodo-muted/92">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${difficultyDot[difficulty]}`} aria-hidden />
      {label}
    </span>
  );
}
