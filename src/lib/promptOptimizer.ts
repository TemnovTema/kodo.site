/**
 * Локальный rule-based оптимизатор промта (без сети, для портфолио).
 * Не имитирует LLM: шаблоны, эвристики и замены по сигналам.
 */

import { evaluatePrompt, type PillarId, type PillarLevel } from "./promptLabEvaluate";

export interface PromptSignals {
  /** Нормализованный текст для поиска */
  normalized: string;
  productHint: "dashboard" | "landing" | "form" | "todo" | "generic";
  mentionsReact: boolean;
  mentionsVue: boolean;
  mentionsTs: boolean;
  mentionsTailwind: boolean;
  /** Найденные «размытые» фразы (фрагменты) */
  vagueHits: string[];
  hasBulletList: boolean;
  charCount: number;
}

export type WeakAreaId = "context" | "constraints" | "stack" | "structure" | "vague_language";

export interface WeakAreaFlag {
  id: WeakAreaId;
  /** насколько критично для итогового текста */
  priority: number;
}

export interface OptimizeResult {
  optimizedText: string;
  /** Короткие пункты: что улучшено (для UI) */
  summaryBullets: string[];
  signals: PromptSignals;
  weakAreas: WeakAreaFlag[];
}

const PILLAR_ORDER: PillarId[] = ["context", "constraints", "stack", "structure"];

export function preprocessPrompt(raw: string): string {
  let t = (raw ?? "").trim();
  t = t.replace(/\r\n/g, "\n");
  t = t.replace(/\n{3,}/g, "\n\n");
  return t;
}

export function extractSignals(text: string): PromptSignals {
  const normalized = text.trim();
  const lower = normalized.toLowerCase();

  let productHint: PromptSignals["productHint"] = "generic";
  if (/(дашборд|dashboard|метрик|график|chart)/i.test(normalized)) productHint = "dashboard";
  else if (/(лендинг|landing|hero|промо|маркетинг)/i.test(normalized)) productHint = "landing";
  else if (/(логин|login|вход|auth|парол|регистрац|форма\s+вход)/i.test(normalized)) productHint = "form";
  else if (/(todo|задач|task|список\s+дел)/i.test(normalized)) productHint = "todo";

  const vaguePatterns: { re: RegExp; label: string }[] = [
    { re: /\bнормальн(о|ый|ая|ое|ые)\b/gi, label: "нормально" },
    { re: /\bкрасив(о|ый|ая|ое)\b/gi, label: "красиво" },
    { re: /\bсовременн(о|ый|ая|ое)\b/gi, label: "современно" },
    { re: /\bпремиальн(о|ый|ая|ое)\b/gi, label: "премиально" },
    { re: /\bаккуратн(о|ый|ая)\b/gi, label: "аккуратно" },
    { re: /\bчисто\b\.?$/gim, label: "чисто" },
    { re: /\bбыстро\b/gi, label: "быстро" },
    { re: /\bудобно\b/gi, label: "удобно" },
  ];

  const vagueHits: string[] = [];
  const seen = new Set<string>();
  for (const { re, label } of vaguePatterns) {
    re.lastIndex = 0;
    if (re.test(normalized) && !seen.has(label)) {
      seen.add(label);
      vagueHits.push(label);
    }
  }

  return {
    normalized,
    productHint,
    mentionsReact: /\breact\b/i.test(normalized),
    mentionsVue: /\bvue\b/i.test(normalized),
    mentionsTs: /\b(typescript|type\s*script|\bts\b)\b/i.test(normalized),
    mentionsTailwind: /\b(tailwind|tailwindcss)\b/i.test(normalized),
    vagueHits,
    hasBulletList: /(?:^|\n)\s*[-•*]\s/.test(normalized) || /(?:^|\n)\s*\d+[\.)]\s/.test(normalized),
    charCount: normalized.length,
  };
}

function pillarLevelsFromEval(pillars: { id: PillarId; level: PillarLevel }[]): Record<PillarId, PillarLevel> {
  return Object.fromEntries(pillars.map((p) => [p.id, p.level])) as Record<PillarId, PillarLevel>;
}

export function detectWeakAreas(
  levels: Record<PillarId, PillarLevel>,
  signals: PromptSignals,
): WeakAreaFlag[] {
  const out: WeakAreaFlag[] = [];
  for (const id of PILLAR_ORDER) {
    if (levels[id] < 2) {
      out.push({ id, priority: 3 - levels[id] });
    }
  }
  if (signals.vagueHits.length > 0) {
    out.push({ id: "vague_language", priority: Math.min(3, 1 + signals.vagueHits.length) });
  }
  out.sort((a, b) => b.priority - a.priority);
  return out;
}

/** Замены размытых формулировок на более конкретные (сохраняем остальной текст). */
function strengthenVaguePhrases(text: string): { text: string; touched: boolean } {
  let t = text;
  let touched = false;

  const apply = (re: RegExp, to: string) => {
    const n = t.replace(re, to);
    if (n !== t) {
      touched = true;
      t = n;
    }
  };

  apply(
    /\b(сделай|сделайте)\s+нормально\b/gi,
    "$1 функционально завершённый интерфейс с понятными состояниями (загрузка, пусто, ошибка)",
  );
  apply(/\bнормальн(ый|ая|ое|ые)\s+/gi, "рабочий ");
  apply(/\bкрасиво\b/gi, "с согласованной типографикой и отступами");
  apply(/\bсовременно\b/gi, "с актуальными UI-паттернами и адаптивной вёрсткой (sm/md/lg)");
  apply(/\bпремиально\b/gi, "со сдержанной визуальной иерархией и аккуратными кромками");
  apply(/\bаккуратно\b/gi, "с предсказуемой сеткой и выравниванием");
  apply(/\bчисто\b(?=\s*[.\n]|$)/gi, "TypeScript, без лишних зависимостей, читаемая структура файлов");
  apply(/\bбыстро\b/gi, "в разумных границах объёма кода");
  apply(/\bудобно\b/gi, "с понятными подписями и фокусом");

  return { text: t, touched };
}

function defaultProductLine(hint: PromptSignals["productHint"]): string {
  switch (hint) {
    case "dashboard":
      return "дашборд с метриками и понятной группировкой блоков";
    case "landing":
      return "маркетинговая страница продукта (hero, блок ценности, CTA)";
    case "form":
      return "экран входа / форма аутентификации";
    case "todo":
      return "клиент для списка задач с фильтрами и вводом";
    default:
      return "целевой экран продукта (уточни домен при необходимости)";
  }
}

function stackBlock(signals: PromptSignals): string {
  const parts: string[] = [];
  if (signals.mentionsReact) parts.push("React");
  else if (signals.mentionsVue) parts.push("Vue");
  else parts.push("React");

  if (signals.mentionsTs) parts.push("TypeScript");
  else parts.push("TypeScript");

  if (signals.mentionsTailwind) parts.push("Tailwind CSS");
  else parts.push("стили: Tailwind CSS (или укажи свой слой)");

  parts.push("явные границы компонентов и файлов (src/components, при необходимости app router)");

  return parts.join(" · ");
}

function buildSections(levels: Record<PillarId, PillarLevel>, signals: PromptSignals): string[] {
  const sections: string[] = [];

  if (levels.context < 2) {
    sections.push(
      `Контекст:\n— Экран / продукт: ${defaultProductLine(signals.productHint)}\n— Пользователь / роль: уточни (например, PM, конечный пользователь B2B)\n— Задача на экране: что пользователь должен сделать или понять`,
    );
  }

  if (levels.constraints < 2) {
    sections.push(
      "Ограничения:\n— Нельзя: тянуть тяжёлые UI-библиотеки без согласования; оставлять секреты в клиенте\n— Критерий готовности: все перечисленные состояния UI видны в коде или в описании компонентов",
    );
  }

  if (levels.stack < 2) {
    sections.push(`Стек:\n— ${stackBlock(signals)}`);
  }

  if (levels.structure < 2) {
    sections.push(
      "Структура вывода:\n— Разбей ответ на именованные компоненты и перечисли ожидаемые файлы\n— Укажи, где живёт состояние и откуда приходят данные (mock / props)",
    );
  }

  return sections;
}

/** Собирает итоговый текст: усиленная копия + блоки по слабым опорам. */
export function assembleOptimizedPrompt(
  strengthenedBase: string,
  levels: Record<PillarId, PillarLevel>,
  signals: PromptSignals,
  vagueTouched: boolean,
): string {
  let body = strengthenedBase.trim();
  const appendix = buildSections(levels, signals);

  if (appendix.length > 0) {
    const sep = body.length > 0 ? "\n\n---\n" : "";
    body = `${body}${sep}${appendix.join("\n\n")}`;
  } else if (vagueTouched && body.length < 400) {
    body = `${body}\n\n— Уточни пустое, загрузку и ошибку там, где уместно.`;
  }

  return body.trim();
}

export function buildImprovementSummary(
  weak: WeakAreaFlag[],
  signals: PromptSignals,
  levels: Record<PillarId, PillarLevel>,
  vagueTouched: boolean,
): string[] {
  const bullets: string[] = [];
  const has = (id: WeakAreaId) => weak.some((w) => w.id === id);

  if (has("context") && levels.context < 2) bullets.push("контекст: экран и задача пользователя");
  if (has("constraints") && levels.constraints < 2) bullets.push("ограничения и критерий готовности");
  if (has("stack") && levels.stack < 2) bullets.push("стек и слои: фреймворк, типизация, стили");
  if (has("structure") && levels.structure < 2) bullets.push("структура вывода: компоненты, файлы, данные");
  if ((has("vague_language") || signals.vagueHits.length > 0) && vagueTouched) {
    bullets.push("размытые формулировки заменены на конкретику");
  } else if (signals.vagueHits.length > 0) {
    bullets.push("оценочные слова сдвинуты к проверяемым формулировкам");
  }

  if (bullets.length === 0) {
    bullets.push("уточнения по четырём опорам промта");
  }

  return bullets.slice(0, 6);
}

/**
 * Возвращает только усиленный текст (без сводки).
 * `weakAreas` зарезервировано: слабые зоны всегда считаются из `evaluatePrompt` локально.
 */
export function optimizePrompt(raw: string, _weakAreas?: WeakAreaFlag[]): string {
  return runLocalPromptOptimizer(raw).optimizedText;
}

/** Полный цикл: препроцесс → оценка → слабые места → текст → сводка */
export function runLocalPromptOptimizer(raw: string): OptimizeResult {
  const pre = preprocessPrompt(raw);
  const ev = evaluatePrompt(pre);
  const levels = pillarLevelsFromEval(ev.pillars);
  const signals = extractSignals(pre);
  const weak = detectWeakAreas(levels, signals);

  const { text: strengthened, touched: vagueTouched } = strengthenVaguePhrases(pre);
  const optimizedText = assembleOptimizedPrompt(strengthened, levels, signals, vagueTouched);

  const summaryBullets = buildImprovementSummary(weak, signals, levels, vagueTouched);

  return {
    optimizedText,
    summaryBullets,
    signals,
    weakAreas: weak,
  };
}
