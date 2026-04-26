import Link from "next/link";
import type { ReactNode } from "react";
import { FormatPageShell, type FormatPageAccent } from "@/components/tasks/FormatPageShell";
import { PageHeader } from "@/components/ui/PageHeader";

const eyebrowTone: Record<FormatPageAccent, string> = {
  purple: "text-kodo-purple/78",
  yellow: "text-kodo-yellow/78",
  green: "text-kodo-green/78",
  blue: "text-kodo-blue/78",
};

export function TaskFormatPageSection({
  accent,
  title,
  description,
  formatEyebrow,
  children,
}: {
  accent: FormatPageAccent;
  title: string;
  description: string;
  /** Одна строка META под заголовком, единый ритм для всех форматов. */
  formatEyebrow: string;
  children: ReactNode;
}) {
  return (
    <>
      <Link href="/tasks" className="kodo-p inline-flex font-medium text-kodo-muted transition hover:text-kodo-fg/90">
        ← Задачи
      </Link>
      <div className="product-section">
        <FormatPageShell accent={accent}>
          <PageHeader
            className="mt-4 max-w-none"
            title={title}
            description={description}
            supportClassName="max-w-2xl"
          />
          <p
            className={`product-meta-quiet kodo-meta mt-2.5 font-semibold uppercase tracking-[0.12em] ${eyebrowTone[accent]}`}
          >
            {formatEyebrow}
          </p>
          {children}
        </FormatPageShell>
      </div>
    </>
  );
}
