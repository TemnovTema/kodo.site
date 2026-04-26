"use client";

import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { PageHeader } from "@/components/ui/PageHeader";

type ModelId = "cursor" | "claude" | "chatgpt" | "universal";
type StepId = 1 | 2 | 3 | 4 | 5 | 6;
const STEP_IDS: StepId[] = [1, 2, 3, 4, 5, 6];
type IterationTypeId = "quick" | "standard" | "deep";

type FormState = {
  creationGoal: string;
  audience: string;
  usageContext: string;
  userOutcome: string;
  requiredElements: string;
  forbiddenThings: string;
  doneCriteria: string;
  framework: string;
  stack: string;
  implementationLimits: string;
  interfaceTone: string[];
  visualDirection: string[];
  avoidVisual: string[];
  customTone: string;
  customDirection: string;
  customAvoid: string;
  referenceLinks: string;
  referenceTakeaways: string;
  referenceImages: File[];
};

const TONE_OPTIONS = ["Строгий", "Технологичный", "Редакционный", "Минималистичный"] as const;
const DIRECTION_OPTIONS = ["Крупная типографика", "Воздух", "Тёмная сцена", "Акцент на структуре"] as const;
const AVOID_OPTIONS = ["Без шаблонного SaaS", "Без перегруза", "Без стеклянного мусора"] as const;

const MODEL_OPTIONS: { id: ModelId; label: string }[] = [
  { id: "cursor", label: "Cursor" },
  { id: "claude", label: "Claude" },
  { id: "chatgpt", label: "ChatGPT" },
  { id: "universal", label: "Универсальный" },
];

const inputClass =
  "kodo-p w-full rounded-xl border border-white/[0.07] bg-kodo-ink/90 px-3.5 py-2.5 text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] placeholder:text-kodo-muted/50 transition-[background-color,border-color,box-shadow,color] duration-150 ease-out focus:border-kodo-blue/38 focus:outline-none focus:ring-2 focus:ring-kodo-blue/14";

/** Компактные однострочные поля на активных шагах */
const inputCompactClass =
  "kodo-p w-full rounded-lg border border-white/[0.06] bg-kodo-ink/90 px-3 py-2 text-[0.9375rem] leading-normal text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] placeholder:text-kodo-muted/48 transition-[background-color,border-color,box-shadow,color] duration-150 ease-out focus:border-kodo-blue/38 focus:outline-none focus:ring-2 focus:ring-kodo-blue/14";

/** Шаг 1: единственный внешний контур шага + фокус зоны ввода (без второй рамки у composer). */
const step1ActiveStepSurface =
  "ui-radius-lg border border-white/[0.058] bg-gradient-to-b from-[#101014] via-[#0c0c0f] to-[#08080b] px-4 pb-3 pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.048)] transition-[border-color,box-shadow,transform] duration-180 ease-out focus-within:border-kodo-blue/20 focus-within:shadow-[inset_0_1px_0_rgba(255,255,255,0.048),inset_0_0_0_1px_rgba(96,135,194,0.065),0_0_18px_rgba(96,135,194,0.04)] sm:px-5 sm:pb-3.5 sm:pt-4 xl:px-6 xl:pb-4 xl:pt-5";

/** Шаг 1: оболочка composer — без своей кромки; иерархия за счёт well + панели и одного border-t между ними. */
const step1ComposerShell = "mt-3 overflow-hidden rounded-xl";

/** Шаг 1: зона ввода — верхняя зона единого composer; низ без жёсткого «обрыва» в панель. */
const step1ComposerInputWell =
  "relative bg-gradient-to-b from-[#1b1b23] to-[#16161c] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),inset_0_-10px_16px_-10px_rgba(0,0,0,0.1)]";

/** Шаг 1: нижняя панель — тот же материал, чуть глубже к низу; мягкий стык с зоной ввода. */
const step1ComposerActionBar =
  "flex flex-col gap-3 border-t border-white/[0.03] bg-gradient-to-b from-[#15151a] to-[#111115] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.028)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 xl:px-6 xl:py-4";

/** Шаг 1: основная кнопка в composer — чуть плотнее, без усиления glow. */
const step1ComposerNextClass =
  "border-kodo-blue/38 bg-kodo-blue/[0.4] text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_0_rgba(255,255,255,0.05),0_5px_16px_rgba(0,0,0,0.38)] enabled:hover:border-kodo-blue/42 enabled:hover:bg-kodo-blue/[0.44]";

const step1ComposerTextareaClass =
  "kodo-p min-h-[6.25rem] w-full resize-y border-0 bg-transparent px-4 py-4 text-[0.9375rem] leading-relaxed text-kodo-fg placeholder:text-kodo-muted/46 outline-none ring-0 focus:outline-none focus:ring-0 sm:min-h-[7rem] sm:px-5 sm:py-5 sm:text-[1rem] xl:min-h-[8.5rem] xl:px-6 xl:py-[1.375rem] xl:text-[1.04rem]";

const quickStartChipBase =
  "kodo-meta rounded-full px-2.5 py-1 text-[0.8125rem] font-medium tracking-tight transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px xl:px-3 xl:py-1.5 xl:text-[0.85rem]";

const quickStartChipInactive =
  `${quickStartChipBase} border-0 bg-white/[0.034] text-kodo-muted/70 shadow-none hover:bg-white/[0.058] hover:text-kodo-fg/84`;

/** Шаг 1: неактивные чипы быстрого старта — чуть «выше» поверхности, без новых кромок. */
const step1QuickStartChipInactive =
  `${quickStartChipBase} border border-white/[0.055] bg-white/[0.115] text-kodo-muted/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.085),0_1px_2px_rgba(0,0,0,0.2)] hover:border-white/[0.075] hover:bg-white/[0.14] hover:text-kodo-fg/94`;

/** Шаг 1: активный пресет — плотный синий + лёгкий подъём, без синего ореола. */
const step1QuickStartChipActive =
  `${quickStartChipBase} border border-kodo-blue/24 bg-kodo-blue/[0.42] text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_3px_rgba(0,0,0,0.28)]`;

const quickStartChipActive = `${quickStartChipBase} border-0 bg-kodo-blue/[0.34] text-kodo-fg/98 shadow-[0_6px_26px_rgba(96,135,194,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]`;

/** Единая поверхность активного шага (как откалиброванный шаг 1). */
const activeStepSurface =
  "ui-radius-lg border border-[var(--kodo-border-outer)] bg-gradient-to-b from-white/[0.04] via-white/[0.014] to-transparent px-4 pb-3 pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.045)] sm:px-5 sm:pb-3.5 sm:pt-4 xl:px-6 xl:pb-4 xl:pt-5";

const stepTitleClass = "kodo-h3 text-kodo-fg";
const fieldLabelClass = "kodo-meta mb-1 block text-[0.8125rem] font-medium text-kodo-muted/64";

/** Чипы выбора на шаге 5 — тот же язык, что и «Быстрый старт». */
const choiceChipInactive = quickStartChipInactive;
const choiceChipPurpleActive = `${quickStartChipBase} border-0 bg-kodo-purple/[0.32] text-kodo-fg/98 shadow-[0_6px_24px_rgba(162,100,157,0.16),inset_0_1px_0_rgba(255,255,255,0.1)]`;
const choiceChipBlueActive = `${quickStartChipBase} border-0 bg-kodo-blue/[0.32] text-kodo-fg/98 shadow-[0_6px_26px_rgba(96,135,194,0.2),inset_0_1px_0_rgba(255,255,255,0.1)]`;
const choiceChipYellowActive = `${quickStartChipBase} border-0 bg-kodo-yellow/[0.26] text-kodo-fg shadow-[0_6px_22px_rgba(219,160,63,0.12),inset_0_1px_0_rgba(255,255,255,0.09)]`;

const stepActionClass =
  "rounded-full border border-kodo-blue/22 bg-kodo-blue/[0.2] px-5 py-2 text-sm font-semibold text-kodo-fg shadow-[0_4px_18px_rgba(96,135,194,0.07)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out enabled:hover:border-kodo-blue/32 enabled:hover:bg-kodo-blue/[0.26] enabled:active:translate-y-px disabled:cursor-not-allowed disabled:border-transparent disabled:bg-white/[0.04] disabled:shadow-none disabled:text-kodo-muted/55";

/** Быстрый старт для шага 1 — пресеты подставляются целиком; смена чипа заменяет текст. */
const STEP_1_QUICK_START: { label: string; seed: string }[] = [
  { label: "Лендинг", seed: "Лендинг: ключевое сообщение, блоки доверия и форма заявки." },
  { label: "Дашборд", seed: "Дашборд: метрики, фильтры и быстрый доступ к разделам." },
  { label: "Мобильный экран", seed: "Мобильный экран: основной сценарий, навигация и ключевые состояния." },
  { label: "Расширение", seed: "Браузерное расширение: панель и действия на странице." },
  { label: "MVP", seed: "MVP: один главный пользовательский поток без лишнего объёма." },
];

/** Заголовок открытого шага: одна строка (название + позиция), под ней тонкая полоса прогресса. */
function ActiveStepHeading({ step, children }: { step: StepId; children: ReactNode }) {
  const pct = (step / 6) * 100;
  return (
    <header>
      <div className="flex items-baseline justify-between gap-2">
        <h3 className={`${stepTitleClass} min-w-0 flex-1 text-balance leading-[1.2] tracking-[-0.02em]`}>{children}</h3>
        <p className="kodo-meta shrink-0 translate-y-[0.04em] text-[0.625rem] font-medium uppercase leading-none tracking-[0.16em] text-kodo-muted/38 tabular-nums">
          {step} из 6
        </p>
      </div>
      <div className="mt-2 h-px w-full overflow-hidden rounded-full bg-white/[0.035]" aria-hidden>
        <div
          className="h-full rounded-full bg-gradient-to-r from-kodo-blue/32 to-kodo-purple/22 transition-[width] duration-200 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </header>
  );
}

function StepActionRow({
  hint,
  disabled,
  onClick,
  density = "default",
}: {
  hint?: ReactNode;
  disabled: boolean;
  onClick: () => void;
  /** compact — ближе к контенту (шаг 1). */
  density?: "default" | "compact";
}) {
  const hasHint = hint != null && hint !== false && hint !== "";
  const rowClass =
    density === "compact" && !hasHint
      ? "mt-4 flex justify-end"
      : density === "compact"
        ? "mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
        : "mt-6 flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4";
  return (
    <div className={rowClass}>
      {hasHint ? (
        <p className="kodo-meta min-w-0 max-w-md text-[0.8125rem] leading-snug text-kodo-muted/48">{hint}</p>
      ) : null}
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`${stepActionClass} shrink-0 ${hasHint ? "self-end sm:self-auto" : ""}`}
      >
        Далее
      </button>
    </div>
  );
}

function compactText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function joinNonEmpty(values: string[]): string {
  return values.map((v) => compactText(v)).filter(Boolean).join(" · ");
}

/** Строка — только заголовок секции (вся строка — «Название:» без текста после двоеточия). */
function promptLineRole(line: string): "header" | "bullet" | "body" {
  const t = line.trimEnd();
  if (line.trim() === "") return "body";
  if (/^\s*-\s/.test(line)) return "bullet";
  if (/^[^:\n]+:\s*$/.test(t)) return "header";
  return "body";
}

function displayPromptBlocks(text: string): string[] {
  return text.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);
}

function PromptOutputBody({ text }: { text: string }) {
  const blocks = displayPromptBlocks(text);
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        return (
          <div key={bi} className={bi > 0 ? "mt-7 border-t border-white/[0.055] pt-7" : ""}>
            {lines.map((line, li) => {
              if (line.trim() === "") {
                return <div key={`${bi}-${li}`} className="h-2 shrink-0" aria-hidden />;
              }
              const role = promptLineRole(line);
              const isFirstLine = li === 0 || lines.slice(0, li).every((l) => l.trim() === "");

              if (role === "header") {
                return (
                  <p
                    key={`${bi}-${li}`}
                    className={[
                      "text-[0.9375rem] font-semibold leading-snug tracking-[-0.015em] text-kodo-fg/94",
                      isFirstLine ? "mt-0" : "mt-5",
                      "mb-1",
                    ].join(" ")}
                  >
                    {line.trim()}
                  </p>
                );
              }
              if (role === "bullet") {
                return (
                  <p
                    key={`${bi}-${li}`}
                    className={[
                      "border-l border-kodo-blue/18 pl-3 text-[0.875rem] leading-[1.62] text-kodo-fg/86 sm:text-[0.90625rem] sm:leading-[1.58] sm:pl-3.5",
                      isFirstLine ? "mt-0" : "mt-1.5",
                    ].join(" ")}
                  >
                    {line.trim()}
                  </p>
                );
              }
              return (
                <p
                  key={`${bi}-${li}`}
                  className={[
                    "text-[0.875rem] leading-[1.62] tracking-[-0.012em] text-kodo-fg/88 sm:text-[0.90625rem] sm:leading-[1.59]",
                    isFirstLine ? "mt-0" : "mt-1.5",
                  ].join(" ")}
                >
                  {line}
                </p>
              );
            })}
          </div>
        );
      })}
    </>
  );
}

/** Компактная строка «метка — значение» в свёрнутом шаге */
function summaryLine(label: string, value: string) {
  if (!compactText(value)) return null;
  return (
    <div key={label} className="flex gap-2.5 text-[0.8125rem] leading-snug">
      <span className="w-[4.75rem] shrink-0 font-medium text-kodo-muted/45 sm:w-[5.5rem]">{label}</span>
      <span className="min-w-0 break-words text-kodo-fg/65">{compactText(value)}</span>
    </div>
  );
}

function StepSummary({
  step,
  title,
  lines,
  onEdit,
}: {
  step: StepId;
  title: string;
  lines: ReactNode[];
  onEdit: (step: StepId) => void;
}) {
  return (
    <div className="rounded-lg bg-white/[0.022] px-3 py-2 transition-[background-color,border-color,box-shadow] duration-150 ease-out sm:px-3.5 sm:py-2">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-kodo-muted/38">Шаг {step}</p>
          <p className="mt-0.5 text-sm font-semibold leading-snug text-kodo-fg/72">{title}</p>
        </div>
        <button
          type="button"
          onClick={() => onEdit(step)}
          className="kodo-meta shrink-0 rounded-full bg-white/[0.04] px-2.5 py-1 text-[0.8125rem] text-kodo-muted/58 transition-[background-color,color,transform] duration-150 ease-out hover:bg-white/[0.07] hover:text-kodo-fg/86 active:translate-y-px"
        >
          Изменить
        </button>
      </div>
      <div className="mt-1.5 space-y-1 pt-1.5">{lines.filter(Boolean)}</div>
    </div>
  );
}

export function PromptLabView() {
  const initialConfirmed: Record<StepId, boolean> = {
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
  };
  const initialForm: FormState = {
    creationGoal: "",
    audience: "",
    usageContext: "",
    userOutcome: "",
    requiredElements: "",
    forbiddenThings: "",
    doneCriteria: "",
    framework: "",
    stack: "",
    implementationLimits: "",
    interfaceTone: [],
    visualDirection: [],
    avoidVisual: [],
    customTone: "",
    customDirection: "",
    customAvoid: "",
    referenceLinks: "",
    referenceTakeaways: "",
    referenceImages: [],
  };

  const [activeStep, setActiveStep] = useState<StepId | 7>(1);
  const [confirmed, setConfirmed] = useState<Record<StepId, boolean>>(initialConfirmed);
  const [model, setModel] = useState<ModelId>("cursor");
  const [iterationType, setIterationType] = useState<IterationTypeId>("standard");
  const [manualPrompt, setManualPrompt] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(initialForm);
  const [copied, setCopied] = useState(false);
  /** Какой пресет «Быстрый старт» сейчас совпадает с полем (если пользователь правит вручную — сбрасывается). */
  const [step1PresetLabel, setStep1PresetLabel] = useState<string | null>(null);

  const allDone = STEP_IDS.every((k) => confirmed[k]);
  const iterationOptions: Array<{ id: IterationTypeId; label: string; hint: string }> = [
    { id: "quick", label: "Быстрая", hint: "Короче ответ" },
    { id: "standard", label: "Стандартная", hint: "Средняя глубина" },
    { id: "deep", label: "Глубокая", hint: "Больше деталей" },
  ];

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function applyStep1QuickStart(label: string, seed: string) {
    setForm((prev) => ({ ...prev, creationGoal: seed }));
    setStep1PresetLabel(label);
  }

  function onCreationGoalChange(value: string) {
    setForm((prev) => ({ ...prev, creationGoal: value }));
    const match = STEP_1_QUICK_START.find((o) => compactText(value) === compactText(o.seed));
    setStep1PresetLabel(match ? match.label : null);
  }

  function toggleArrayValue(key: "interfaceTone" | "visualDirection" | "avoidVisual", value: string) {
    setForm((prev) => {
      const has = prev[key].includes(value);
      return {
        ...prev,
        [key]: has ? prev[key].filter((v) => v !== value) : [...prev[key], value],
      };
    });
  }

  function confirmStep(step: StepId) {
    setConfirmed((prev) => ({ ...prev, [step]: true }));
    setActiveStep(step === 6 ? 7 : ((step + 1) as StepId));
  }

  function editStep(step: StepId) {
    setConfirmed((prev) => {
      return { ...prev, [step]: false };
    });
    setActiveStep(step);
  }

  function copyPrompt() {
    void navigator.clipboard.writeText(finalPrompt).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    });
  }

  function resetLab() {
    setForm(initialForm);
    setConfirmed(initialConfirmed);
    setActiveStep(1);
    setModel("cursor");
    setIterationType("standard");
    setManualPrompt(null);
    setCopied(false);
    setStep1PresetLabel(null);
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    updateField("referenceImages", files);
  }

  const stepIsValid: Record<StepId, boolean> = {
    1: compactText(form.creationGoal).length > 0,
    2:
      compactText(form.audience).length > 0 &&
      compactText(form.usageContext).length > 0 &&
      compactText(form.userOutcome).length > 0,
    3:
      compactText(form.requiredElements).length > 0 &&
      compactText(form.forbiddenThings).length > 0 &&
      compactText(form.doneCriteria).length > 0,
    4:
      compactText(form.framework).length > 0 &&
      compactText(form.stack).length > 0 &&
      compactText(form.implementationLimits).length > 0,
    5:
      form.interfaceTone.length > 0 &&
      form.visualDirection.length > 0 &&
      form.avoidVisual.length > 0,
    6:
      (compactText(form.referenceLinks).length > 0 || form.referenceImages.length > 0) &&
      compactText(form.referenceTakeaways).length > 0,
  };

  const computedPrompt = useMemo(() => {
    const tone = [...form.interfaceTone, compactText(form.customTone)].filter(Boolean).join(", ");
    const visual = [...form.visualDirection, compactText(form.customDirection)].filter(Boolean).join(", ");
    const avoid = [...form.avoidVisual, compactText(form.customAvoid)].filter(Boolean).join(", ");
    const refs = compactText(form.referenceLinks) || "без ссылок";
    const images = form.referenceImages.length > 0 ? `${form.referenceImages.length} image ref` : "без image refs";

    const base = [
      `Нужно создать: ${compactText(form.creationGoal)}.`,
      `Для кого: ${compactText(form.audience)}.`,
      `Контекст использования: ${compactText(form.usageContext)}.`,
      `Пользователь должен понять / сделать: ${compactText(form.userOutcome)}.`,
      "",
      "Требования к результату:",
      `- Обязательные элементы: ${compactText(form.requiredElements)}.`,
      `- Что нельзя делать: ${compactText(form.forbiddenThings)}.`,
      `- Критерий готовности: ${compactText(form.doneCriteria)}.`,
      "",
      "Стек и среда:",
      `- Технология / фреймворк: ${compactText(form.framework)}.`,
      `- Язык / стек: ${compactText(form.stack)}.`,
      `- Ограничения реализации: ${compactText(form.implementationLimits)}.`,
      "",
      "Стиль и направление:",
      `- Характер интерфейса: ${tone || "уточнить"}.`,
      `- Визуальные опоры: ${visual || "уточнить"}.`,
      `- Что исключить: ${avoid || "уточнить"}.`,
      "",
      "Референсы:",
      `- Ссылки: ${refs}.`,
      `- Изображения: ${images}.`,
      `- Что взять из референсов: ${compactText(form.referenceTakeaways)}.`,
      "",
      "Формат ответа: дай структуру экрана, ключевые блоки, компоненты/секции и финальный вариант реализации в указанном стеке.",
    ].join("\n");

    const iterationLine =
      iterationType === "quick"
        ? "Режим итерации: быстрая — краткий, практичный ответ без лишних разветвлений."
        : iterationType === "deep"
          ? "Режим итерации: глубокая — детальная проработка с разбором компромиссов и вариантов."
          : "Режим итерации: стандартная — сбалансированная глубина ответа.";
    const withIteration = `${base}\n${iterationLine}`;

    if (model === "universal") return withIteration;
    if (model === "cursor") return `Сделай ответ в формате для Cursor-проекта.\n\n${withIteration}`;
    if (model === "claude") return `Сформулируй решение как инженерный дизайн + реализацию.\n\n${withIteration}`;
    return `Сделай максимально практичный ответ: сначала план, затем реализация.\n\n${withIteration}`;
  }, [form, model, iterationType]);

  const finalPrompt = manualPrompt ?? computedPrompt;

  return (
    <ProductPageFrame width="wide">
      <PageHeader
        title="Лаборатория промта"
        description="Ответьте на вопросы для написания точного промта."
      />

      <section className="product-section space-y-4 xl:space-y-5" aria-label="Пошаговый билдер промта">
        {confirmed[1] ? (
          <StepSummary
            step={1}
            title="Что вы хотите создать?"
            lines={[summaryLine("Задача", form.creationGoal)]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 1 && (
            <div className={step1ActiveStepSurface}>
              <ActiveStepHeading step={1}>Что вы хотите создать?</ActiveStepHeading>
              <div className={step1ComposerShell}>
                <div className={step1ComposerInputWell}>
                  <textarea
                    id="prompt-lab-step1-goal"
                    value={form.creationGoal}
                    onChange={(e) => onCreationGoalChange(e.target.value)}
                    placeholder="Например: лендинг продукта, экран настроек, MVP одного сценария…"
                    rows={4}
                    aria-label="Опишите, что хотите создать"
                    className={step1ComposerTextareaClass}
                  />
                </div>
                <div className={step1ComposerActionBar}>
                  <div className="min-w-0 flex-1">
                    <p className="kodo-meta mb-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-kodo-muted/48">
                      Быстрый старт
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {STEP_1_QUICK_START.map(({ label, seed }) => {
                        const active = step1PresetLabel === label;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => applyStep1QuickStart(label, seed)}
                            className={active ? step1QuickStartChipActive : step1QuickStartChipInactive}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!stepIsValid[1]}
                    onClick={() => confirmStep(1)}
                    className={`${stepActionClass} ${step1ComposerNextClass} h-10 w-full shrink-0 px-6 sm:w-auto sm:self-center xl:h-11 xl:px-7 xl:text-[0.95rem]`}
                  >
                    Далее
                  </button>
                </div>
              </div>
            </div>
          )
        )}

        {confirmed[2] ? (
          <StepSummary
            step={2}
            title="Для кого?"
            lines={[
              summaryLine("Аудитория", form.audience),
              summaryLine("Контекст", form.usageContext),
              summaryLine("Действие", form.userOutcome),
            ]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 2 && (
            <div className={activeStepSurface}>
              <ActiveStepHeading step={2}>Для кого?</ActiveStepHeading>
              <div className="mt-2.5 space-y-2.5">
                <div>
                  <label htmlFor="prompt-lab-audience" className={fieldLabelClass}>
                    Аудитория
                  </label>
                  <input
                    id="prompt-lab-audience"
                    value={form.audience}
                    onChange={(e) => updateField("audience", e.target.value)}
                    placeholder="Кто основной пользователь"
                    className={inputCompactClass}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-context" className={fieldLabelClass}>
                    Контекст
                  </label>
                  <input
                    id="prompt-lab-context"
                    value={form.usageContext}
                    onChange={(e) => updateField("usageContext", e.target.value)}
                    placeholder="Где и когда пользуется продуктом"
                    className={inputCompactClass}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-outcome" className={fieldLabelClass}>
                    Действие
                  </label>
                  <input
                    id="prompt-lab-outcome"
                    value={form.userOutcome}
                    onChange={(e) => updateField("userOutcome", e.target.value)}
                    placeholder="Что пользователь должен понять или сделать"
                    className={inputCompactClass}
                  />
                </div>
              </div>
              <StepActionRow disabled={!stepIsValid[2]} onClick={() => confirmStep(2)} density="compact" />
            </div>
          )
        )}

        {confirmed[3] ? (
          <StepSummary
            step={3}
            title="Что должно получиться?"
            lines={[
              summaryLine("Обязательно", form.requiredElements),
              summaryLine("Запреты", form.forbiddenThings),
              summaryLine("Готово", form.doneCriteria),
            ]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 3 && (
            <div className={activeStepSurface}>
              <ActiveStepHeading step={3}>Что должно получиться?</ActiveStepHeading>
              <div className="mt-2.5 space-y-2.5">
                <div>
                  <label htmlFor="prompt-lab-required" className={fieldLabelClass}>
                    Обязательно
                  </label>
                  <textarea
                    id="prompt-lab-required"
                    value={form.requiredElements}
                    onChange={(e) => updateField("requiredElements", e.target.value)}
                    placeholder="Что обязательно входит в результат"
                    rows={2}
                    className={`${inputClass} mt-1 py-2.5`}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-forbidden" className={fieldLabelClass}>
                    Запреты
                  </label>
                  <textarea
                    id="prompt-lab-forbidden"
                    value={form.forbiddenThings}
                    onChange={(e) => updateField("forbiddenThings", e.target.value)}
                    placeholder="Чего избегать (тон, объём, подходы)"
                    rows={2}
                    className={`${inputClass} mt-1 py-2.5`}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-done" className={fieldLabelClass}>
                    Критерий готовности
                  </label>
                  <textarea
                    id="prompt-lab-done"
                    value={form.doneCriteria}
                    onChange={(e) => updateField("doneCriteria", e.target.value)}
                    placeholder="Когда результат можно считать принятым"
                    rows={3}
                    className={`${inputClass} mt-1`}
                  />
                </div>
              </div>
              <StepActionRow disabled={!stepIsValid[3]} onClick={() => confirmStep(3)} density="compact" />
            </div>
          )
        )}

        {confirmed[4] ? (
          <StepSummary
            step={4}
            title="Стек и среда"
            lines={[
              summaryLine("Фреймворк", form.framework),
              summaryLine("Стек", form.stack),
              summaryLine("Лимиты", form.implementationLimits),
            ]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 4 && (
            <div className={activeStepSurface}>
              <ActiveStepHeading step={4}>Стек и среда</ActiveStepHeading>
              <div className="mt-2.5 space-y-2.5">
                <div>
                  <label htmlFor="prompt-lab-framework" className={fieldLabelClass}>
                    Фреймворк / платформа
                  </label>
                  <input
                    id="prompt-lab-framework"
                    value={form.framework}
                    onChange={(e) => updateField("framework", e.target.value)}
                    placeholder="Например: Next.js, SwiftUI, Tauri"
                    className={inputCompactClass}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-stack" className={fieldLabelClass}>
                    Язык и стек
                  </label>
                  <input
                    id="prompt-lab-stack"
                    value={form.stack}
                    onChange={(e) => updateField("stack", e.target.value)}
                    placeholder="TypeScript, стили, БД — по необходимости"
                    className={inputCompactClass}
                  />
                </div>
                <div>
                  <label htmlFor="prompt-lab-limits" className={fieldLabelClass}>
                    Ограничения
              </label>
              <textarea
                    id="prompt-lab-limits"
                    value={form.implementationLimits}
                    onChange={(e) => updateField("implementationLimits", e.target.value)}
                    placeholder="Сроки, SSR, доступность, деплой — что важно учесть"
                    rows={2}
                    className={`${inputClass} mt-1 py-2.5`}
                  />
                </div>
              </div>
              <StepActionRow disabled={!stepIsValid[4]} onClick={() => confirmStep(4)} density="compact" />
            </div>
          )
        )}

        {confirmed[5] ? (
          <StepSummary
            step={5}
            title="Стиль и направление"
            lines={[
              summaryLine("Тон", joinNonEmpty([...form.interfaceTone, form.customTone])),
              summaryLine("Визуал", joinNonEmpty([...form.visualDirection, form.customDirection])),
              summaryLine("Исключить", joinNonEmpty([...form.avoidVisual, form.customAvoid])),
            ]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 5 && (
            <div className={activeStepSurface}>
              <ActiveStepHeading step={5}>Стиль и направление</ActiveStepHeading>
              <div className="mt-2.5 space-y-3">
                <div>
                  <p className={`${fieldLabelClass} mb-1.5`}>Тон интерфейса</p>
                  <div className="flex flex-wrap gap-1.5">
                    {TONE_OPTIONS.map((option) => {
                      const active = form.interfaceTone.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayValue("interfaceTone", option)}
                          className={active ? choiceChipPurpleActive : choiceChipInactive}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    value={form.customTone}
                    onChange={(e) => updateField("customTone", e.target.value)}
                    placeholder="Свой тон одной фразой (по желанию)"
                    className={`mt-2 ${inputCompactClass}`}
                  />
                </div>

                <div>
                  <p className={`${fieldLabelClass} mb-1.5`}>Визуальные опоры</p>
                  <div className="flex flex-wrap gap-1.5">
                    {DIRECTION_OPTIONS.map((option) => {
                      const active = form.visualDirection.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleArrayValue("visualDirection", option)}
                          className={active ? choiceChipBlueActive : choiceChipInactive}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    value={form.customDirection}
                    onChange={(e) => updateField("customDirection", e.target.value)}
                    placeholder="Своя опора одной фразой (по желанию)"
                    className={`mt-2 ${inputCompactClass}`}
                  />
                </div>

                <div>
                  <p className={`${fieldLabelClass} mb-1.5`}>Исключить</p>
                  <div className="flex flex-wrap gap-1.5">
                    {AVOID_OPTIONS.map((option) => {
                      const active = form.avoidVisual.includes(option);
                      return (
                      <button
                          key={option}
                        type="button"
                          onClick={() => toggleArrayValue("avoidVisual", option)}
                          className={active ? choiceChipYellowActive : choiceChipInactive}
                      >
                          {option}
                      </button>
                      );
                    })}
                    </div>
                  <input
                    value={form.customAvoid}
                    onChange={(e) => updateField("customAvoid", e.target.value)}
                    placeholder="Своё ограничение (по желанию)"
                    className={`mt-2 ${inputCompactClass}`}
                  />
                </div>
              </div>

              <StepActionRow disabled={!stepIsValid[5]} onClick={() => confirmStep(5)} density="compact" />
            </div>
          )
        )}

        {confirmed[6] ? (
          <StepSummary
            step={6}
            title="Референсы"
            lines={[
              summaryLine("Ссылки", form.referenceLinks),
              summaryLine("Фокус", form.referenceTakeaways),
              form.referenceImages.length > 0
                ? summaryLine("Файлы", form.referenceImages.map((f) => f.name).join(", "))
                : null,
            ]}
            onEdit={editStep}
          />
        ) : (
          activeStep === 6 && (
            <div className={activeStepSurface}>
              <ActiveStepHeading step={6}>Референсы</ActiveStepHeading>
              <div className="mt-2.5 space-y-2.5">
                <div>
                  <label htmlFor="prompt-lab-refs" className={fieldLabelClass}>
                    Ссылки
                  </label>
                  <textarea
                    id="prompt-lab-refs"
                    value={form.referenceLinks}
                    onChange={(e) => updateField("referenceLinks", e.target.value)}
                    placeholder="URL по одному на строку (или опишите словами)"
                    rows={2}
                    className={`${inputClass} mt-1 py-2.5`}
                  />
          </div>
                <div>
                  <label htmlFor="prompt-lab-takeaways" className={fieldLabelClass}>
                    Что перенять
                  </label>
                  <textarea
                    id="prompt-lab-takeaways"
                    value={form.referenceTakeaways}
                    onChange={(e) => updateField("referenceTakeaways", e.target.value)}
                    placeholder="Композиция, типографика, паттерны — конкретно"
                    rows={2}
                    className={`${inputClass} mt-1 py-2.5`}
                  />
        </div>
                <label className="block rounded-lg bg-white/[0.04] px-3 py-2.5 text-kodo-muted/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                  <span className="kodo-meta block text-[0.8125rem] font-medium text-kodo-fg/86">Изображения</span>
                  <span className="kodo-meta mt-0.5 block text-[0.75rem] text-kodo-muted/52">PNG, JPG, WEBP</span>
                  <input type="file" accept="image/*" multiple onChange={onFileChange} className="mt-2 block w-full text-sm" />
                </label>
                {form.referenceImages.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {form.referenceImages.map((image) => (
                      <span
                        key={`${image.name}-${image.size}`}
                        className="kodo-meta rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[0.75rem] text-kodo-muted/68"
                      >
                        {image.name}
                      </span>
          ))}
        </div>
                )}
              </div>
              <StepActionRow disabled={!stepIsValid[6]} onClick={() => confirmStep(6)} density="compact" />
            </div>
          )
        )}
      </section>

      {allDone && activeStep === 7 && (
        <section className="product-section pt-6 sm:pt-7" aria-label="Результат промта">
          <div className={activeStepSurface}>
            <header className="rounded-xl bg-white/[0.035] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-4 sm:py-3">
              <div className="min-w-0">
                <p className="kodo-meta text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-kodo-muted/36">
                  Результат
                </p>
                <h3 className="mt-0.5 text-lg font-semibold leading-snug tracking-tight text-kodo-fg sm:text-xl">
                  Готовый промт
                </h3>
              </div>
              <div className="mt-3 flex shrink-0 flex-wrap items-center gap-1 rounded-full bg-black/20 p-1 sm:mt-0">
                {MODEL_OPTIONS.map((option) => {
                  const active = model === option.id;
                  const icon = option.id === "cursor" ? "⌁" : option.id === "claude" ? "✦" : option.id === "chatgpt" ? "◎" : "◌";
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setModel(option.id);
                        setManualPrompt(null);
                      }}
                      className={[
                        "kodo-meta inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.8125rem] font-medium transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px",
                        active
                          ? "bg-kodo-blue/[0.3] text-kodo-fg/98 shadow-[0_4px_18px_rgba(96,135,194,0.14),inset_0_1px_0_rgba(255,255,255,0.09)]"
                          : "text-kodo-muted/72 hover:bg-white/[0.06] hover:text-kodo-fg/88",
                      ].join(" ")}
                    >
                      <span className="text-[0.78rem] opacity-90" aria-hidden>
                        {icon}
                      </span>
                      <span>{option.label}</span>
                    </button>
                  );
                })}
        </div>
            </header>

            <div className="mt-4">
              <p className="kodo-meta mb-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-kodo-muted/38">
                Текст промта
              </p>
              <div
                className="max-h-[min(400px,52vh)] overflow-auto rounded-xl border border-white/[0.09] bg-kodo-ink/94 px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] selection:bg-kodo-blue/25 sm:px-4 sm:py-4"
                role="region"
                aria-label="Сгенерированный текст промта"
              >
                <PromptOutputBody text={finalPrompt} />
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.065] pt-5">
              <p className={`${fieldLabelClass} mb-1.5`}>Итерация</p>
              <div className="flex flex-wrap gap-1.5">
                {iterationOptions.map((option) => {
                  const active = iterationType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      title={option.hint}
                      onClick={() => {
                        setIterationType(option.id);
                        setManualPrompt(null);
                      }}
                      className={active ? choiceChipBlueActive : choiceChipInactive}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <footer className="mt-4 flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
                <button
                  type="button"
                  onClick={resetLab}
                  className="rounded-full bg-white/[0.045] px-4 py-2 text-sm font-semibold text-kodo-muted/72 transition-[background-color,color,transform] duration-150 ease-out hover:bg-white/[0.075] hover:text-kodo-fg/88 active:translate-y-px"
                >
                  Попробовать снова
                </button>
                <button
                  type="button"
                  onClick={copyPrompt}
                  className={
                    copied
                      ? "rounded-full border border-kodo-green/22 bg-kodo-green/[0.16] px-5 py-2 text-sm font-semibold text-kodo-fg shadow-[0_4px_16px_rgba(120,180,140,0.08)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px sm:min-w-[11rem]"
                      : `sm:min-w-[11rem] ${stepActionClass}`
                  }
                >
                  {copied ? "Скопировано" : "Скопировать промт"}
                </button>
              </footer>
            </div>
          </div>
      </section>
      )}
    </ProductPageFrame>
  );
}
