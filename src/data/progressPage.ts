/** Статический контент страницы «Прогресс» (демо-сводка в едином тоне с главной). */

export type ProgressSkillCard = {
  id: string;
  title: string;
  interpretation: string;
  trend: string;
  percent: number;
  insight: string;
};

export type ProgressThemeRow = {
  id: string;
  label: string;
  /** Доля внимания / частота сценариев, % */
  weightPercent: number;
};

export const progressSummaryIntro = {
  promptQuality: "Стабильный рост: рамки задачи чаще задаются явно.",
  codeReading: "База держится: структура кода читается до деталей стиля.",
  improvement: "Точечно: следующий шаг формулируется, но не всегда первым приоритетом.",
  riskSense: "В поле зрения: слабые места замечаются, если не торопить вывод.",
};

export const progressSkillCards: ProgressSkillCard[] = [
  {
    id: "prompting",
    title: "Промптинг",
    interpretation: "Насколько устойчиво вы задаёте границы, а не настроение.",
    trend: "в росте",
    percent: 62,
    insight: "Сильнее всего прогресс там, где вы фиксируете формат ответа и критерий готовности.",
  },
  {
    id: "code-reading",
    title: "Чтение кода",
    interpretation: "Способность видеть швы и дубли раньше, чем править косметику.",
    trend: "стабильно",
    percent: 48,
    insight: "Повтор в JSX и протекание логики в разметку начинают узнаваться быстрее.",
  },
  {
    id: "improvement",
    title: "Улучшение",
    interpretation: "Переход от «ещё раз сгенерировать» к следующему осмысленному шагу.",
    trend: "точечно",
    percent: 35,
    insight: "Чаще всего не хватает явного приоритета: что менять первым в следующей итерации.",
  },
  {
    id: "risk",
    title: "Чувство риска",
    interpretation: "Заметность хрупкости до того, как она стала багом в проде.",
    trend: "наблюдение",
    percent: 41,
    insight: "Мелкие формы и связанность дашборда — зоны, где риск прячется под спокойным UI.",
  },
];

export const progressThemeRows: ProgressThemeRow[] = [
  { id: "prompting", label: "Промптинг", weightPercent: 34 },
  { id: "code", label: "Чтение кода", weightPercent: 28 },
  { id: "architecture", label: "Архитектура", weightPercent: 22 },
  { id: "security", label: "Безопасность", weightPercent: 16 },
];

export const progressAttention = {
  title: "Куда сместить фокус",
  lead: "Без интерактива — просто ориентиры для следующих проходов.",
  bullets: [
    "Усилить критерии готовности в промте до проверяемого чеклиста, а не до общих слов.",
    "В чтении кода — сначала дубли и границы состояния, потом нейминг и отступы.",
    "В сценариях с формами и дашбордами — явно проходить путь отказа и рассинхрон блоков.",
  ],
};
