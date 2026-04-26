export type PillarLevel = 0 | 1 | 2;

export type PillarId = "context" | "constraints" | "stack" | "structure";

export type PromptQuality = "weak" | "basic" | "controlled" | "strong";

export interface PillarResult {
  id: PillarId;
  title: string;
  level: PillarLevel;
  levelLabel: string;
  explanation: string;
  gap: string;
}

export interface EvaluationResult {
  pillars: PillarResult[];
  quality: PromptQuality;
  qualityLabel: string;
  qualityWhy: string;
  suggestions: string[];
  improvedPrompt: string;
  whatChanged: string[];
}

const LEVEL_LABELS: Record<PillarLevel, string> = {
  0: "отсутствует",
  1: "частично",
  2: "ясно задано",
};

const QUALITY_LABELS: Record<PromptQuality, string> = {
  weak: "Слабый",
  basic: "Базовый",
  controlled: "Управляемый",
  strong: "Сильный",
};

function clampScore(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/** 0–3 internal score → pillar level */
function scoreToLevel(score: number): PillarLevel {
  if (score <= 0) return 0;
  if (score === 1) return 1;
  if (score === 2) return 1;
  return 2;
}

function scoreContext(text: string): { score: number; gap: string; explanation: string } {
  const t = text.trim();
  let score = 0;

  const hasProduct = /(лендинг|landing|сайт|приложение|дашборд|dashboard|интерфейс|страниц|продукт|saas|стартап|todo|todo-|форма|магазин|каталог|админк|портал)/i.test(
    t,
  );
  const hasAudience = /(для\s|пользовател|клиент|b2b|команда|аудитория|покупател|новичок|разработчик)/i.test(
    t,
  );
  const hasGoal = /(цель|конверс|регистрац|продаж|показать|собрать|лид|подпис|онбординг|задач)/i.test(t);

  if (hasProduct) score += 1;
  if (hasAudience || hasGoal) score += 1;
  if (hasAudience && hasGoal) score += 1;

  if (t.length < 28) score = clampScore(score, 0, 1);

  const level = scoreToLevel(score);
  let gap: string;
  let explanation: string;
  if (level === 0) {
    gap = "Не ясно: продукт, для кого экран, зачем он.";
    explanation = "Модель заполняет пробелы типовыми допущениями.";
  } else if (level === 1) {
    gap = "Продукт есть; аудитория или цель размыты.";
    explanation = "Остаётся простор под «универсальный» код.";
  } else {
    gap = "Продукт и цель экрана заданы.";
    explanation = "Есть опора вместо абстрактного «интерфейса».";
  }

  return { score, gap, explanation };
}

function scoreConstraints(text: string): { score: number; gap: string; explanation: string } {
  const t = text.trim();
  let score = 0;

  const boundary = /(нельзя|не\s+использовать|без\s|только\s|запрет|исключи|кроме|не\s+должен|ограничен)/i.test(
    t,
  );
  const acceptance = /(критер|приёмк|должно\s|обязательно|ожида|если\s+не|definition\s+of\s+done|acceptance)/i.test(
    t,
  );
  const explicitList = /^[\s\S]*(?:^|\n)\s*[-•*]\s/m.test(t) || /^\d+\.\s/m.test(t);

  if (boundary) score += 1;
  if (acceptance) score += 1;
  if (explicitList) score += 1;

  if (t.length < 24) score = clampScore(score, 0, 1);

  const level = scoreToLevel(score);
  let gap: string;
  let explanation: string;
  if (level === 0) {
    gap = "Нет запретов и критерия «готово».";
    explanation = "Модель тащит лишние библиотеки и сценарии.";
  } else if (level === 1) {
    gap = "Границы есть; приёмка размыта.";
    explanation = "Без явных «нельзя» код всё равно разъедется.";
  } else {
    gap = "Границы и ожидание результата заданы.";
    explanation = "Рамки дают предсказуемую реализацию и спокойное ревью.";
  }

  return { score, gap, explanation };
}

function scoreStack(text: string): { score: number; gap: string; explanation: string } {
  const t = text.trim();
  let score = 0;

  const framework = /(react|vue|svelte|angular|next\.?js|nextjs|nuxt|remix)/i.test(t);
  const lang = /(typescript|type\s*script|\bts\b|javascript|\bjs\b)/i.test(t);
  const style = /(tailwind|css\s*modules|sass|scss|styled|emotion|shadcn|mui|chakra)/i.test(t);
  const routing = /(app\s*router|pages\s*router|react\s*router|маршрут|роутинг|\/[a-z]+)/i.test(t);

  if (framework) score += 1;
  if (lang || style) score += 1;
  if (routing || (framework && lang)) score += 1;

  if (t.length < 20) score = clampScore(score, 0, 1);

  const level = scoreToLevel(score);
  let gap: string;
  let explanation: string;
  if (level === 0) {
    gap = "Стек не назван — всё на усмотрение модели.";
    explanation = "Язык, UI-слой и роутинг задают форму файлов; их нет в запросе.";
  } else if (level === 1) {
    gap = "Технология есть; стиль, типизация или роутинг не связаны.";
    explanation = "Лишние зависимости и смешение паттернов всё ещё возможны.";
  } else {
    gap = "Фреймворк и слои (типизация, стили, маршруты) заданы.";
    explanation = "Можно собрать согласованную структуру пакетов и компонентов.";
  }

  return { score, gap, explanation };
}

function scoreStructure(text: string): { score: number; gap: string; explanation: string } {
  const t = text.trim();
  let score = 0;

  const structWords =
    /(секци|компонент|файл|папк|props|проп|состояни|state|разбить|структур|дерев|модул|экспорт|import|композиц)/i.test(
      t,
    );
  const files = /(\.tsx|\.ts|\.jsx|компонент\s+[A-Z]|src\/|app\/)/i.test(t);
  const list = /^[\s\S]*(?:^|\n)\s*[-•*]\s/m.test(t) || /\n\s*\d+\./.test(t);

  if (structWords) score += 1;
  if (files) score += 1;
  if (list) score += 1;

  if (t.length < 22) score = clampScore(score, 0, 1);

  const level = scoreToLevel(score);
  let gap: string;
  let explanation: string;
  if (level === 0) {
    gap = "Нет формы ответа: секции, файлы, границы компонентов.";
    explanation = "Без швов в запросе получается монолит.";
  } else if (level === 1) {
    gap = "Декомпозиция намечена; границы и артефакты не названы.";
    explanation = "Файлы и пропсы остаются размытыми.";
  } else {
    gap = "Компоненты, файлы или каркас ответа запрошены явно.";
    explanation = "Логику можно разнести по модулям, а не в одну простыню.";
  }

  return { score, gap, explanation };
}

function overallQuality(levels: PillarLevel[]): PromptQuality {
  const avg = levels.reduce<number>((a, b) => a + b, 0) / 4;
  if (avg < 0.65) return "weak";
  if (avg < 1.15) return "basic";
  if (avg < 1.65) return "controlled";
  return "strong";
}

function qualityWhy(q: PromptQuality, pillars: PillarResult[]): string {
  const weak = pillars.filter((p) => p.level === 0).map((p) => p.title.toLowerCase());
  if (q === "strong") {
    return "Четыре опоры закрыты: контекст, рамки, стек, форма ответа.";
  }
  if (q === "controlled") {
    return "Промт уже ведёт генерацию; остались точечные пробелы.";
  }
  if (q === "basic") {
    return weak.length
      ? `Слабее всего: ${weak.slice(0, 2).join(", ")}${weak.length > 2 ? "…" : ""}.`
      : "Есть зацепки, мало плотности формулировок.";
  }
  return weak.length
    ? `Критично пусто: ${weak.slice(0, 3).join(", ")}.`
    : "Запрос короткий или расплывчатый — модель подставит дефолты.";
}

function buildSuggestions(pillars: PillarResult[]): string[] {
  const pool: { id: PillarId; text: string; weight: number }[] = [];

  const byId = Object.fromEntries(pillars.map((p) => [p.id, p])) as Record<PillarId, PillarResult>;

  if (byId.context.level < 2) {
    pool.push({
      id: "context",
      text: "Для кого экран и какую задачу он закрывает.",
      weight: 3 - byId.context.level,
    });
  }
  if (byId.constraints.level < 2) {
    pool.push({
      id: "constraints",
      text: "Вместо «современно» — запреты и критерий готовности.",
      weight: 3 - byId.constraints.level,
    });
  }
  if (byId.stack.level < 2) {
    pool.push({
      id: "stack",
      text: "Стек явно: фреймворк, типизация, стили, при нужде роутинг.",
      weight: 3 - byId.stack.level,
    });
  }
  if (byId.structure.level < 2) {
    pool.push({
      id: "structure",
      text: "Секции, компоненты, файлы или пропсы и состояние.",
      weight: 3 - byId.structure.level,
    });
  }

  pool.sort((a, b) => b.weight - a.weight);
  const seen = new Set<PillarId>();
  const out: string[] = [];
  for (const item of pool) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item.text);
    if (out.length >= 4) break;
  }
  if (out.length < 2) {
    out.push("Маркированный список — меньше скрытых допущений.");
  }
  return out.slice(0, 4);
}

function buildImprovedPrompt(
  text: string,
  pillars: PillarResult[],
): { text: string; changes: string[] } {
  const t = text.trim();
  const byId = Object.fromEntries(pillars.map((p) => [p.id, p])) as Record<PillarId, PillarResult>;
  const changes: string[] = [];
  const additions: string[] = [];

  if (byId.context.level < 2) {
    additions.push(
      "Контекст:\n— Продукт: …\n— Аудитория: …\n— Цель экрана (одним предложением): …",
    );
    changes.push("Блок контекста: продукт, аудитория, цель.");
  }
  if (byId.constraints.level < 2) {
    additions.push(
      "Ограничения:\n— Нельзя: …\n— Критерий готовности: …",
    );
    changes.push("Границы и критерий приёмки.");
  }
  if (byId.stack.level < 2) {
    additions.push(
      "Стек:\n— Фреймворк и язык: …\n— Стили: …\n— Роутинг (если нужен): …",
    );
    changes.push("Стек и слои вместо намёка «на React».");
  }
  if (byId.structure.level < 2) {
    additions.push(
      "Структура ответа:\n— Имена компонентов / файлов: …\n— Где состояние и откуда данные: …",
    );
    changes.push("Декомпозиция и форма артефактов.");
  }

  if (additions.length === 0) {
    const polished =
      t +
      (/\n$/.test(t) ? "" : "\n") +
      "\n— Уточни edge-cases (пусто, ошибка, загрузка), если ещё не перечислены.";
    changes.push("Явные состояния UI.");
    return { text: polished, changes };
  }

  const head = t.length > 0 ? `${t}\n\n` : "";
  return { text: `${head}${additions.join("\n\n")}`, changes };
}

export function evaluatePrompt(raw: string): EvaluationResult {
  const text = raw ?? "";
  const c = scoreContext(text);
  const n = scoreConstraints(text);
  const s = scoreStack(text);
  const st = scoreStructure(text);

  const pillars: PillarResult[] = [
    {
      id: "context",
      title: "Контекст",
      level: scoreToLevel(c.score),
      levelLabel: LEVEL_LABELS[scoreToLevel(c.score)],
      explanation: c.explanation,
      gap: c.gap,
    },
    {
      id: "constraints",
      title: "Ограничения",
      level: scoreToLevel(n.score),
      levelLabel: LEVEL_LABELS[scoreToLevel(n.score)],
      explanation: n.explanation,
      gap: n.gap,
    },
    {
      id: "stack",
      title: "Стек",
      level: scoreToLevel(s.score),
      levelLabel: LEVEL_LABELS[scoreToLevel(s.score)],
      explanation: s.explanation,
      gap: s.gap,
    },
    {
      id: "structure",
      title: "Структура вывода",
      level: scoreToLevel(st.score),
      levelLabel: LEVEL_LABELS[scoreToLevel(st.score)],
      explanation: st.explanation,
      gap: st.gap,
    },
  ];

  const quality = overallQuality(pillars.map((p) => p.level));
  const suggestions = buildSuggestions(pillars);
  const { text: improvedPrompt, changes: whatChanged } = buildImprovedPrompt(text, pillars);

  return {
    pillars,
    quality,
    qualityLabel: QUALITY_LABELS[quality],
    qualityWhy: qualityWhy(quality, pillars),
    suggestions,
    improvedPrompt,
    whatChanged,
  };
}

export const PROMPT_LAB_PLACEHOLDER = "Продукт, стек, форма ответа — без догадок модели.";

export const PROMPT_LAB_WEAK_EXAMPLE = `Сделай лендинг для стартапа. Современно, на React.`;

export const PROMPT_LAB_DEFAULT_WEAK = `Сделай нормальный дашборд с графиками. React. Чисто.`;
