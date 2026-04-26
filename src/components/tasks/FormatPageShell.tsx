import type { ReactNode } from "react";

export type FormatPageAccent = "purple" | "yellow" | "green" | "blue";

/** Лёгкий оттенок сверху — без отдельной «цветной коробки», в духе хаба «Задачи». */
const accentWash: Record<FormatPageAccent, string> = {
  purple: "from-kodo-purple/[0.055] via-white/[0.02]",
  yellow: "from-kodo-yellow/[0.045] via-white/[0.02]",
  green: "from-kodo-green/[0.05] via-white/[0.02]",
  blue: "from-kodo-blue/[0.05] via-white/[0.02]",
};

/**
 * Поверхность страниц форматов — та же логика, что у статистики на `/tasks`,
 * с едва заметным градиентом формата.
 */
export function FormatPageShell({
  accent,
  children,
}: {
  accent: FormatPageAccent;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.065] bg-gradient-to-b ${accentWash[accent]} to-[rgba(8,8,11,0.97)] px-4 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.028)] sm:px-6 sm:py-8`}
    >
      {children}
    </div>
  );
}
