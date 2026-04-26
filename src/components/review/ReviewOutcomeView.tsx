"use client";

import { useSearchParams } from "next/navigation";
import type { ScenarioDetail } from "@/types/kodo";
import { TaskCompletionPanel } from "@/components/tasks/TaskCompletionPanel";
import { tasksHubSurface } from "@/components/tasks/tasksHubVisual";
import { getPromptWorkCompletionSkillGains } from "@/lib/taskCompletionRewards";
import { JUDGMENT_STEP_LABELS } from "@/data/judgmentFlow";
import type { ConfidenceLevel } from "@/data/judgmentFlow";
import { getPromptTaskOrder } from "@/data/taskFormats";

const riskTone: Record<"green" | "yellow" | "purple" | "blue", { label: string }> = {
  green: { label: "text-kodo-green" },
  yellow: { label: "text-kodo-yellow" },
  purple: { label: "text-kodo-purple" },
  blue: { label: "text-kodo-blue" },
};

const CONF_LABEL: Record<ConfidenceLevel, string> = {
  low: "Не уверен",
  mid: "Скорее уверен",
  high: "Уверен",
};

export function ReviewOutcomeView({ scenario }: { scenario: ScenarioDetail }) {
  const order = getPromptTaskOrder(scenario.id);
  const params = useSearchParams();
  const c1 = params.get("c1") ?? "";
  const c2 = params.get("c2") ?? "";
  const c3 = params.get("c3") ?? "";
  const conf = (params.get("conf") as ConfidenceLevel | null) ?? null;

  const opts = scenario.player.judgmentStepOptions;
  const fb = scenario.review.judgmentFeedback;

  const label1 = opts[0].find((o) => o.id === c1)?.label ?? "—";
  const label2 = opts[1].find((o) => o.id === c2)?.label ?? "—";
  const label3 = opts[2].find((o) => o.id === c3)?.label ?? "—";

  const f1 = c1 ? fb[0].feedbackByOption[c1] : undefined;
  const f2 = c2 ? fb[1].feedbackByOption[c2] : undefined;
  const f3 = c3 ? fb[2].feedbackByOption[c3] : undefined;

  const hasChoices = Boolean(c1 && c2 && c3);
  const completionSkills = getPromptWorkCompletionSkillGains(scenario.review.skillGains);

  return (
    <div className="product-canvas min-h-full min-w-0">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <header className="max-w-[min(42rem,58ch)]">
          <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{scenario.review.headline}</p>
          <h1 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-[1.65rem]">{scenario.title}</h1>
          <p className="product-section-intro mt-2.5">{scenario.review.subline}</p>
        </header>

        <div className="mt-10 max-w-[min(42rem,58ch)]">
          <TaskCompletionPanel
            supportLine={
              hasChoices ? "Разбор пройден, ответ зафиксирован." : "Задача завершена, можно перейти к следующему шагу."
            }
            skillGains={completionSkills}
            primary={
              order?.nextId
                ? { href: `/scenarios/${order.nextId}`, label: "Следующая задача" }
                : { href: "/tasks", label: "К задачам" }
            }
            secondary={
              order?.previousId
                ? { href: `/scenarios/${order.previousId}`, label: "Предыдущая задача" }
                : { href: "/tasks", label: "К задачам" }
            }
            tertiary={{ href: `/scenarios/${scenario.id}`, label: "Повторить" }}
          />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className={`${tasksHubSurface} p-6 lg:p-7`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Ваши ответы</p>
            {!hasChoices && (
              <p className="kodo-p mt-4 text-kodo-muted">
                Перейдите из сценария с тремя выборами — здесь появится разбор по каждому шагу.
              </p>
            )}
            {hasChoices && (
              <div className="mt-6 space-y-8">
                {[label1, label2, label3].map((label, i) => {
                  const block = [f1, f2, f3][i];
                  const stepLabel = JUDGMENT_STEP_LABELS[i];
                  return (
                    <div key={stepLabel}>
                      <p className="kodo-meta font-semibold uppercase tracking-wider text-kodo-muted">{stepLabel}</p>
                      <p className="kodo-p mt-2 text-kodo-fg">{label}</p>
                      {block && (
                        <div className="mt-4 border-t border-white/[0.06] pt-4">
                          <p className="kodo-p font-medium text-kodo-fg">{block.verdict}</p>
                          <p className="kodo-p mt-1 text-kodo-muted">{block.detail}</p>
                        </div>
                      )}
                      {!block && (
                        <p className="kodo-meta mt-2 text-kodo-muted">Разбор для этого варианта не найден.</p>
                      )}
                    </div>
                  );
                })}
                {conf && conf in CONF_LABEL && (
                  <p className="kodo-meta border-t border-white/[0.06] pt-6 text-kodo-muted">
                    Уверенность: <span className="text-kodo-fg/90">{CONF_LABEL[conf as ConfidenceLevel]}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          <div className={`${tasksHubSurface} p-6 lg:p-7`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Почему это важно</p>
            <ul className="mt-4 space-y-5">
              {scenario.review.whyItMatters.map((w) => (
                <li key={w.title}>
                  <p className="kodo-p font-medium text-kodo-fg">{w.title}</p>
                  <p className="kodo-p mt-1 text-kodo-muted">{w.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold tracking-tight text-kodo-fg sm:text-xl">Маркеры риска</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {scenario.review.risks.map((r) => {
              const t = riskTone[r.tone];
              return (
                <div
                  key={r.id}
                  className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.03] to-[rgba(8,8,11,0.92)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:p-5"
                >
                  <p className={`kodo-meta font-semibold ${t.label}`}>{r.label}</p>
                  <p className="kodo-p mt-2 text-kodo-muted">{r.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <div className={`${tasksHubSurface} p-6 lg:p-7`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Улучшенный промпт</p>
            <pre className="kodo-meta mt-4 max-h-[min(360px,50vh)] overflow-auto whitespace-pre-wrap font-mono leading-relaxed text-kodo-fg/95">
              {scenario.review.improvedPrompt}
            </pre>
          </div>
          <div className={`${tasksHubSurface} p-6 lg:p-7`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Заметки по реализации</p>
            <ul className="kodo-p mt-4 list-disc space-y-2 pl-5 text-kodo-muted">
              {scenario.review.implementationNotes.map((n) => (
                <li key={n} className="leading-relaxed">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
}
