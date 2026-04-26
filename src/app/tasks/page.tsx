import { AppShell } from "@/components/layout/AppShell";
import Link from "next/link";
import { TaskTypeLinkCard, type TaskHubCardAccent } from "@/components/tasks/TaskTypeLinkCard";
import { TasksHubStats } from "@/components/tasks/TasksHubStats";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import type { TaskFormatId } from "@/data/taskFormats";
import { TASK_FORMAT_HUB } from "@/data/taskFormats";

const hubAccent: Record<TaskFormatId, TaskHubCardAccent> = {
  scenarios: "green",
  "fix-code": "blue",
  "complete-program": "yellow",
  "implement-program": "purple",
};

const taskCardMetaLine: Record<TaskFormatId, string> = {
  scenarios: "Промптинг · 4 задачи · 18 мин",
  "fix-code": "Логика · 4 задачи · 5 мин",
  "complete-program": "Функции · 4 задачи · 5 мин",
  "implement-program": "Строки · 4 задачи · 7 мин",
};

type Props = { searchParams: Promise<{ lang?: string }> };

export default async function TasksHubPage({ searchParams }: Props) {
  const languageOptions = [
    { id: "javascript", label: "JavaScript" },
    { id: "python", label: "Python" },
    { id: "typescript", label: "TypeScript" },
    { id: "cpp", label: "C++" },
  ] as const;

  const { lang } = await searchParams;
  const activeLanguage = languageOptions.some((item) => item.id === lang) ? lang : "javascript";

  return (
    <AppShell>
      <ProductPageFrame width="wide">
        <header className="product-page-head">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0 max-w-[min(46rem,62ch)]">
              <h1 className="kodo-h1 product-page-title">Задачи</h1>
              <p className="kodo-p product-support mt-1.5">
                Короткие упражнения для развития навыка промтинга, чтения кода и базовой реализации.
              </p>
            </div>
            <nav
              className="inline-flex w-full min-w-0 rounded-xl border border-white/[0.055] bg-white/[0.024] p-1 sm:w-auto"
              aria-label="Выбор языка задач"
            >
              <div className="grid w-full grid-cols-2 gap-1 sm:w-auto sm:grid-cols-4">
                {languageOptions.map((lang) => {
                  const isActive = lang.id === activeLanguage;
                  return (
                    <Link
                      key={lang.id}
                      href={`/tasks?lang=${lang.id}`}
                      className={[
                        "inline-flex h-10 items-center justify-center rounded-lg px-3.5 text-[0.875rem] font-medium tracking-tight transition xl:h-11 xl:px-4 xl:text-[0.9375rem]",
                        isActive
                          ? "border border-kodo-blue/30 bg-kodo-blue/[0.16] text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_8px_rgba(0,0,0,0.28)]"
                          : "border border-transparent text-kodo-muted/86 hover:border-white/[0.06] hover:bg-white/[0.045] hover:text-kodo-fg/95",
                      ].join(" ")}
                    >
                      {lang.label}
                    </Link>
                  );
                })}
              </div>
            </nav>
          </div>
        </header>

        <TasksHubStats />

        <section className="product-section !mt-5 sm:!mt-6" aria-labelledby="task-formats-heading">
          <div className="min-w-0">
            <h2
              id="task-formats-heading"
              className="text-balance text-xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-2xl"
            >
              Форматы задач
            </h2>
            <p className="product-section-intro mt-1.5 sm:mt-2">
              Выберите тип практики — откроется первая задача формата.
            </p>
          </div>
          <div className="mt-6 grid auto-rows-fr gap-5 sm:gap-6 md:grid-cols-2 xl:mt-7 xl:gap-7 2xl:gap-8">
            {TASK_FORMAT_HUB.map((f, index) => (
              <TaskTypeLinkCard
                key={f.id}
                href={f.href}
                title={f.title}
                description={f.description}
                meta={taskCardMetaLine[f.id]}
                coverSrc={
                  f.id === "scenarios"
                    ? "/tasks-prompt-cover.png"
                    : f.id === "fix-code"
                      ? "/tasks-fix-code-cover.png"
                    : f.id === "complete-program"
                      ? "/tasks-complete-program-cover.png"
                      : f.id === "implement-program"
                        ? "/tasks-implement-program-cover.png"
                      : undefined
                }
                accent={hubAccent[f.id]}
                leadCard={index === 0}
              />
            ))}
          </div>
        </section>
      </ProductPageFrame>
    </AppShell>
  );
}
