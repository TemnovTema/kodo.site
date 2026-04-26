"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import type { CodingExerciseContent } from "@/data/codingTaskExercises";
import {
  getCodingTaskOrder,
  TASK_FORMAT_TITLES,
  type CodingTaskFormatId,
  type StarterTask,
} from "@/data/taskFormats";
import { getCodingCompletionSkillGains } from "@/lib/taskCompletionRewards";
import { TaskCompletionPanel } from "@/components/tasks/TaskCompletionPanel";
import { DifficultyLevelChip } from "@/components/product/chips";
import { TaskSequenceNav } from "@/components/tasks/TaskSequenceNav";
import {
  taskPrimaryCta,
  taskSecondaryCta,
  tasksHubMetaChip,
  tasksHubSurface,
  taskWorkAreaShell,
} from "@/components/tasks/tasksHubVisual";

const CODE_KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "do",
  "switch",
  "case",
  "break",
  "continue",
  "try",
  "catch",
  "finally",
  "throw",
  "new",
  "class",
  "extends",
  "import",
  "export",
  "from",
  "default",
  "async",
  "await",
  "typeof",
  "instanceof",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "def",
  "pass",
  "None",
  "True",
  "False",
  "and",
  "or",
  "not",
]);

const CODE_TOKEN_REGEX =
  /\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[()[\]{}.,;:+\-*/%<>=!&|^~?:]/gm;

function codeTokenClass(token: string, nextChunk: string): string {
  if (token.startsWith("//") || token.startsWith("#")) return "text-kodo-muted/58";
  if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) return "text-kodo-green/85";
  if (/^\d/.test(token)) return "text-kodo-yellow/88";
  if (CODE_KEYWORDS.has(token)) return "text-kodo-blue/92";
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(token) && nextChunk.trimStart().startsWith("(")) return "text-kodo-fg/96";
  if (/^[()[\]{}.,;:+\-*/%<>=!&|^~?:]$/.test(token)) return "text-kodo-muted/78";
  return "text-kodo-fg/86";
}

function renderHighlightedCode(code: string) {
  const chunks: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  CODE_TOKEN_REGEX.lastIndex = 0;
  while ((match = CODE_TOKEN_REGEX.exec(code)) !== null) {
    const [token] = match;
    const idx = match.index;
    if (idx > lastIndex) {
      chunks.push(
        <span key={`plain-${lastIndex}`} className="text-kodo-fg/74">
          {code.slice(lastIndex, idx)}
        </span>,
      );
    }
    const nextChunk = code.slice(idx + token.length, idx + token.length + 12);
    chunks.push(
      <span key={`tok-${idx}`} className={codeTokenClass(token, nextChunk)}>
        {token}
      </span>,
    );
    lastIndex = idx + token.length;
  }
  if (lastIndex < code.length) {
    chunks.push(
      <span key={`tail-${lastIndex}`} className="text-kodo-fg/74">
        {code.slice(lastIndex)}
      </span>,
    );
  }
  return chunks;
}

export function CodingTaskSessionView({
  format,
  task,
  exercise,
}: {
  format: CodingTaskFormatId;
  task: StarterTask;
  exercise: CodingExerciseContent;
}) {
  const [code, setCode] = useState(exercise.initialCode);
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const highlightRef = useRef<HTMLPreElement | null>(null);
  const highlightedCode = useMemo(() => renderHighlightedCode(code), [code]);

  const progressPct = completed ? 100 : checked ? 85 : 40;
  const order = getCodingTaskOrder(format, task.id);
  const completionSkills = getCodingCompletionSkillGains(task, format);
  const taskPath = `/tasks/${format}/${task.id}`;
  const nextTaskHref = order?.nextId ? `/tasks/${format}/${order.nextId}` : null;
  const previousTaskHref = order?.previousId ? `/tasks/${format}/${order.previousId}` : null;

  if (completed) {
    return (
      <div className="product-canvas min-h-full min-w-0">
        <div className="mx-auto max-w-[920px] px-4 py-4 sm:px-5 sm:py-5">
          <header className="border-b border-white/[0.042] pb-4">
            {order && (
              <TaskSequenceNav
                formatTitle={TASK_FORMAT_TITLES[format]}
                index={order.index}
                total={order.total}
                previousHref={previousTaskHref}
                nextHref={nextTaskHref}
              />
            )}
            <h1 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-[1.65rem]">{task.title}</h1>
          </header>

          <div className="mt-8">
            <TaskCompletionPanel
              supportLine="Решение принято, зафиксируйте вывод и переходите дальше."
              skillGains={completionSkills}
              primary={
                nextTaskHref ? { href: nextTaskHref, label: "Следующая задача" } : { href: "/tasks", label: "К задачам" }
              }
              secondary={
                previousTaskHref
                  ? { href: previousTaskHref, label: "Предыдущая задача" }
                  : { href: "/tasks", label: "К задачам" }
              }
              tertiary={{ href: taskPath, label: "Повторить" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-canvas min-h-full min-w-0">
      <div className="mx-auto max-w-[920px] px-4 py-4 sm:px-5 sm:py-5">
        <header className="border-b border-white/[0.042] pb-4">
          {order && (
            <TaskSequenceNav
              formatTitle={TASK_FORMAT_TITLES[format]}
              index={order.index}
              total={order.total}
              previousHref={previousTaskHref}
              nextHref={nextTaskHref}
            />
          )}

          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-semibold leading-snug tracking-tight text-kodo-fg sm:text-[1.65rem]">
                {task.title}
              </h1>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 gap-y-2">
                <DifficultyLevelChip difficulty={task.difficulty} />
                <div className="flex flex-wrap gap-1.5">
                  {task.tags.map((t) => (
                    <span key={t} className={tasksHubMetaChip}>
                      {t}
                    </span>
                  ))}
                </div>
                <span className="hidden text-kodo-muted/50 sm:inline" aria-hidden>
                  ·
                </span>
                <span className="kodo-meta text-kodo-muted/80">~{task.timeMinutes} мин</span>
              </div>
            </div>
            <div className="w-full shrink-0 sm:max-w-[200px]">
              <div className="kodo-meta flex items-center justify-between text-kodo-muted">
                <span>{checked ? "Шаг 2 из 2" : "Шаг 1 из 2"}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-kodo-blue/90 to-kodo-purple/85 transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className={`mt-4 ${tasksHubSurface} p-4 sm:p-5`}>
            <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{exercise.missionEyebrow}</p>
            <p className="mt-2 text-[15px] leading-snug text-kodo-fg/95 sm:text-base">{exercise.missionLine}</p>
            <p className="kodo-meta mt-3 text-kodo-muted/75">{task.topicLine}</p>
          </div>
        </header>

        <section className="mt-5" aria-labelledby="coding-work-heading">
          <h2 id="coding-work-heading" className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">
            Рабочая область
          </h2>
          <div className={`mt-3 ${taskWorkAreaShell}`}>
            <div className="flex items-center justify-between border-b border-white/[0.038] bg-white/[0.018] px-3 py-2">
              <span className="kodo-meta font-mono text-kodo-muted/90">{exercise.fileName}</span>
              <span className="kodo-meta text-kodo-muted/65">редактор · прототип</span>
            </div>
            <label htmlFor="coding-task-editor" className="sr-only">
              Код задания
            </label>
            <div className="relative">
              <pre
                ref={highlightRef}
                aria-hidden
                className="kodo-p pointer-events-none min-h-[11rem] w-full overflow-auto border-0 px-3 py-3 font-mono text-[13px] leading-relaxed tracking-[0.01em] text-kodo-fg sm:min-h-[12rem] sm:px-4 sm:text-sm"
              >
                {highlightedCode}
                {"\n"}
              </pre>
              <textarea
                id="coding-task-editor"
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={(e) => {
                  if (!highlightRef.current) return;
                  highlightRef.current.scrollTop = e.currentTarget.scrollTop;
                  highlightRef.current.scrollLeft = e.currentTarget.scrollLeft;
                }}
                spellCheck={false}
                className="kodo-p absolute inset-0 min-h-[11rem] w-full resize-y border-0 bg-transparent px-3 py-3 font-mono text-[13px] leading-relaxed tracking-[0.01em] text-transparent caret-kodo-fg placeholder:text-kodo-muted/45 selection:bg-kodo-blue/25 focus:outline-none sm:min-h-[12rem] sm:px-4 sm:text-sm"
              />
            </div>
          </div>
        </section>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {!checked ? (
              <button type="button" onClick={() => setChecked(true)} className={taskPrimaryCta}>
                Проверить
              </button>
            ) : (
              <button type="button" onClick={() => setCompleted(true)} className={taskPrimaryCta}>
                Завершить задачу
              </button>
            )}
            <Link href="/tasks" className={taskSecondaryCta}>
              К задачам
            </Link>
          </div>
          {checked && (
            <p className="kodo-meta max-w-md text-kodo-muted/88 sm:text-right">{exercise.insight}</p>
          )}
        </div>

        {checked && !completed && (
          <p className="kodo-meta mt-4 border-t border-white/[0.038] pt-4 text-kodo-muted/70">
            Автопроверка появится в следующей версии. Сверьтесь с подсказкой и нажмите «Завершить задачу», чтобы
            зафиксировать результат.
          </p>
        )}
      </div>
    </div>
  );
}
