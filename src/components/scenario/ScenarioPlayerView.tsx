"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ScenarioDetail } from "@/types/kodo";
import { PromptPanel } from "@/components/ui/PromptPanel";
import { CodeSnippetPanel } from "@/components/ui/CodeSnippetPanel";
import { DecisionOptionCard } from "@/components/ui/DecisionOptionCard";
import { DifficultyLevelChip, SkillCategoryChip } from "@/components/product/chips";
import { FileTree } from "./FileTree";
import { LandingPreview } from "./LandingPreview";
import {
  CONFIDENCE_OPTIONS,
  JUDGMENT_QUESTIONS,
  JUDGMENT_STEP_LABELS,
  type ConfidenceLevel,
} from "@/data/judgmentFlow";
import { getPromptTaskOrder, TASK_FORMAT_TITLES } from "@/data/taskFormats";
import { TaskSequenceNav } from "@/components/tasks/TaskSequenceNav";
import {
  taskPrimaryCta,
  tasksHubMetaChip,
  tasksHubSurface,
  taskWorkAreaShell,
} from "@/components/tasks/tasksHubVisual";

type Tab = "structure" | "code" | "notes";

export function ScenarioPlayerView({ scenario }: { scenario: ScenarioDetail }) {
  const router = useRouter();
  const p = scenario.player;
  const [tab, setTab] = useState<Tab>("code");
  const [c1, setC1] = useState<string | null>(null);
  const [c2, setC2] = useState<string | null>(null);
  const [c3, setC3] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);

  const activeFile = useMemo(
    () => p.codeSnippet.file.split("/").pop() ?? "file.tsx",
    [p.codeSnippet.file],
  );

  const progress = Math.min(100, Math.round((p.stepCurrent / p.stepsTotal) * 100));
  const order = getPromptTaskOrder(scenario.id);

  const judgmentSteps = p.judgmentStepOptions;
  const step1Complete = Boolean(c1);
  const step2Visible = step1Complete;
  const step3Visible = Boolean(c2);
  const allAnswered = Boolean(c1 && c2 && c3);
  const canContinue = allAnswered;

  function continueReview() {
    if (!canContinue) return;
    const q = new URLSearchParams();
    q.set("c1", c1!);
    q.set("c2", c2!);
    q.set("c3", c3!);
    if (confidence) q.set("conf", confidence);
    router.push(`/review/${scenario.id}?${q.toString()}`);
  }

  return (
    <div className="product-canvas min-h-full min-w-0">
      <header className="border-b border-white/[0.065]">
        <div className="mx-auto max-w-[1000px] px-4 py-7 sm:px-6 sm:py-8">
          {order && (
            <TaskSequenceNav
              formatTitle={TASK_FORMAT_TITLES.scenarios}
              index={order.index}
              total={order.total}
              previousHref={order.previousId ? `/scenarios/${order.previousId}` : null}
              nextHref={order.nextId ? `/scenarios/${order.nextId}` : null}
            />
          )}
          <div className={`${order ? "mt-5 " : ""}flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between`}>
            <div className="min-w-0 flex-1">
              <h1 className="text-balance text-2xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-[1.65rem]">
                {scenario.title}
              </h1>
            </div>
            <div className="w-full shrink-0 sm:max-w-[200px]">
              <div className="kodo-meta flex items-center justify-between text-kodo-muted">
                <span>
                  Шаг {p.stepCurrent} из {p.stepsTotal}
                </span>
                <span>{progress}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-kodo-purple/90 to-kodo-blue/90 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className={`mt-6 ${tasksHubSurface} p-5 sm:p-6`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Ваша задача</p>
            <p className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-kodo-fg sm:text-xl">{p.task}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 gap-y-2 border-t border-white/[0.06] pt-4">
              <DifficultyLevelChip difficulty={scenario.difficulty} />
              <span className={tasksHubMetaChip}>~{scenario.timeMinutes} мин</span>
              {scenario.skills.map((s) => (
                <SkillCategoryChip key={s} skill={s} emphasis="soft" />
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1000px] min-w-0 px-4 py-10 sm:px-6">
        <section aria-labelledby="materials-heading">
          <h2 id="materials-heading" className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">
            Материалы для анализа
          </h2>

          <div className="mt-5 space-y-7">
            <div>
              <PromptPanel text={p.originalPrompt} />
            </div>

            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Сгенерированный вывод</p>
                <span className={tasksHubMetaChip}>статичное превью</span>
              </div>
              <div className={`${taskWorkAreaShell} p-3`}>
                <LandingPreview {...p.preview} />
              </div>
            </div>

            <div className={`${tasksHubSurface} p-4 sm:p-5`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Код и структура</p>
                <div className="flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-black/22 p-1">
                  {(
                    [
                      ["structure", "Структура"],
                      ["code", "Код"],
                      ["notes", "Заметки"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={[
                        "kodo-meta rounded-full px-3 py-1.5 font-medium transition",
                        tab === id
                          ? "border border-kodo-blue/40 bg-kodo-blue/[0.14] text-kodo-fg shadow-[0_0_12px_rgba(96,135,194,0.05)]"
                          : "border border-transparent text-kodo-muted hover:text-kodo-fg",
                      ].join(" ")}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                {tab === "structure" && (
                  <ul className="kodo-p space-y-2 text-kodo-muted">
                    {p.structureNotes.map((s) => (
                      <li
                        key={s}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 leading-relaxed"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                {tab === "code" && (
                  <div className="flex min-h-[320px] flex-col gap-3 lg:flex-row">
                    <div className={`w-full shrink-0 lg:max-w-[220px] ${tasksHubSurface} p-3`}>
                      <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">Файлы</p>
                      <div className="mt-3 max-h-[280px] overflow-auto">
                        <FileTree nodes={p.fileTree} activeFile={activeFile} onPick={() => {}} />
                      </div>
                    </div>
                    <div className="min-h-0 min-w-0 flex-1">
                      <CodeSnippetPanel file={p.codeSnippet.file} lines={p.codeSnippet.lines} />
                    </div>
                  </div>
                )}
                {tab === "notes" && (
                  <ul className="kodo-p space-y-2 leading-relaxed text-kodo-muted">
                    {p.notesTab.map((n) => (
                      <li key={n} className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3">
                        {n}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="answer-heading">
          <div className={`${tasksHubSurface} p-5 sm:p-7`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${tasksHubMetaChip} font-semibold uppercase tracking-[0.1em]`}>Суждение</span>
              <span className="kodo-meta text-kodo-muted/85">три коротких шага — затем разбор</span>
            </div>

            <ol className="mt-4 flex flex-wrap gap-1.5" aria-label="Прогресс суждения">
              {JUDGMENT_STEP_LABELS.map((label, i) => {
                const done = (i === 0 && c1) || (i === 1 && c2) || (i === 2 && c3);
                const active =
                  (i === 0 && !c1) ||
                  (i === 1 && c1 && !c2) ||
                  (i === 2 && c2 && !c3);
                return (
                  <li key={label}>
                    <span
                      className={[
                        "kodo-meta inline-flex items-center rounded-full border px-2.5 py-1",
                        done
                          ? "border-kodo-green/32 bg-kodo-green/[0.08] text-kodo-fg"
                          : active
                            ? "border-kodo-blue/40 bg-kodo-blue/[0.12] text-kodo-fg"
                            : "border-white/[0.08] bg-transparent text-kodo-muted",
                      ].join(" ")}
                    >
                      <span className="mr-1.5 font-mono text-[0.7rem] opacity-70">{i + 1}</span>
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>

            <h2 id="answer-heading" className="sr-only">
              Три шага суждения
            </h2>

            <div className="mt-7">
              <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{JUDGMENT_STEP_LABELS[0]}</p>
              <p className="mt-2 text-lg font-semibold leading-snug text-kodo-fg sm:text-xl">{JUDGMENT_QUESTIONS[0]}</p>
              <div className="mt-4 space-y-3">
                {judgmentSteps[0].map((opt) => (
                  <DecisionOptionCard
                    key={opt.id}
                    label={opt.label}
                    selected={c1 === opt.id}
                    onSelect={() => {
                      setC1(opt.id);
                      setC2(null);
                      setC3(null);
                    }}
                  />
                ))}
              </div>
            </div>

            {step2Visible && (
              <div className="mt-8 border-t border-white/[0.06] pt-8">
                <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{JUDGMENT_STEP_LABELS[1]}</p>
                <p className="mt-2 text-lg font-semibold leading-snug text-kodo-fg sm:text-xl">{JUDGMENT_QUESTIONS[1]}</p>
                <div className="mt-4 space-y-3">
                  {judgmentSteps[1].map((opt) => (
                    <DecisionOptionCard
                      key={opt.id}
                      label={opt.label}
                      selected={c2 === opt.id}
                      onSelect={() => {
                        setC2(opt.id);
                        setC3(null);
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {step3Visible && (
              <div className="mt-8 border-t border-white/[0.06] pt-8">
                <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{JUDGMENT_STEP_LABELS[2]}</p>
                <p className="mt-2 text-lg font-semibold leading-snug text-kodo-fg sm:text-xl">{JUDGMENT_QUESTIONS[2]}</p>
                <div className="mt-4 space-y-3">
                  {judgmentSteps[2].map((opt) => (
                    <DecisionOptionCard key={opt.id} label={opt.label} selected={c3 === opt.id} onSelect={() => setC3(opt.id)} />
                  ))}
                </div>
              </div>
            )}

            {allAnswered && (
              <div className="mt-7 border-t border-white/[0.06] pt-7">
                <p className="kodo-meta text-kodo-muted/88">Насколько ты уверен?</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {CONFIDENCE_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setConfidence(confidence === o.id ? null : o.id)}
                      className={[
                        "kodo-meta rounded-full border px-3 py-1.5 font-medium transition",
                        confidence === o.id
                          ? "border-kodo-blue/40 bg-kodo-blue/[0.14] text-kodo-fg"
                          : "border-white/[0.1] text-kodo-muted hover:border-kodo-blue/22 hover:text-kodo-fg",
                      ].join(" ")}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <button
                type="button"
                onClick={continueReview}
                disabled={!canContinue}
                className={`${taskPrimaryCta} w-full min-h-[2.65rem] sm:w-auto sm:min-w-[220px] sm:px-8`}
              >
                Перейти к разбору
              </button>
            </div>

            <details className="kodo-p mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-kodo-muted">
              <summary className="kodo-meta cursor-pointer select-none font-medium text-kodo-fg/90">Подсказка (по желанию)</summary>
              <ul className="kodo-p mt-2 list-disc space-y-1 pl-5 leading-relaxed">
                <li>Сравни превью с тем, что видно в коде.</li>
                <li>Ищи доминирующую проблему и её последствия — не «любой недочёт».</li>
              </ul>
            </details>
            <p className="kodo-meta mt-4 leading-relaxed text-kodo-muted/80">
              Фокус: {p.insightStrip}
              {p.skillFocus.length > 0 && (
                <span className="ml-1 text-kodo-muted">({p.skillFocus.join(" · ")})</span>
              )}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
