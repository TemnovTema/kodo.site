export interface SkillMetric {
  id: string;
  label: string;
  short: string;
  score: number;
  level: string;
  growth: string;
  nextScenarioId: string;
}

export const skillMetrics: SkillMetric[] = [
  {
    id: "prompt-quality",
    label: "Качество промпта",
    short: "Ограничения, структура и критерии приёмки в запросе.",
    score: 62,
    level: "Рост",
    growth: "+8 за неделю (макет)",
    nextScenarioId: "task-app-prompt",
  },
  {
    id: "code-reading",
    label: "Чтение кода",
    short: "Читать вывод ИИ как структуру, не как скриншот.",
    score: 58,
    level: "Рост",
    growth: "+5 после последнего сценария",
    nextScenarioId: "jsx-marketing-page",
  },
  {
    id: "risk-awareness",
    label: "Чувство риска",
    short: "Хрупкость, границы доверия и сценарии отказа.",
    score: 54,
    level: "База",
    growth: "+3 (макет)",
    nextScenarioId: "login-security",
  },
  {
    id: "improvement-mindset",
    label: "Итерация",
    short: "Из замечания — в следующий конкретный шаг.",
    score: 60,
    level: "Рост",
    growth: "+6 (макет)",
    nextScenarioId: "fragile-dashboard",
  },
  {
    id: "architecture-sense",
    label: "Архитектурное чутьё",
    short: "Как компоненты и данные переживут масштаб.",
    score: 49,
    level: "База",
    growth: "стабильно",
    nextScenarioId: "fragile-dashboard",
  },
];

export const weakZones = [
  {
    id: "w1",
    text: "Слабость визуала замечаешь быстро — иногда позже всплывает хрупкость JSX.",
  },
  {
    id: "w2",
    text: "Промпт становится точнее — следующий рычаг: границы компонентов раньше.",
  },
  {
    id: "w3",
    text: "Безопасность в «простых» формах требует практики: доверие не на виду.",
  },
];
