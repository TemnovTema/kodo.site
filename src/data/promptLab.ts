export interface PromptPrinciple {
  id: string;
  title: string;
  body: string;
}

export const promptPrinciples: PromptPrinciple[] = [
  {
    id: "context",
    title: "Контекст",
    body: "Назови продукт, пользователя и рамки — иначе модель дорисует дефолты.",
  },
  {
    id: "constraints",
    title: "Ограничения",
    body: "Явные границы важнее прилагательных: «премиально» — не спецификация.",
  },
  {
    id: "stack",
    title: "Стек",
    body: "Фреймворк, стили, роутинг — лучше проговорить, чем догадываться.",
  },
  {
    id: "structure",
    title: "Структура вывода",
    body: "Проси компоненты, файлы и пропсы — форма важнее объёма.",
  },
  {
    id: "reuse",
    title: "Повторное использование",
    body: "Общие примитивы раньше — меньше копипасты потом.",
  },
  {
    id: "risk",
    title: "Риски",
    body: "Авторизация, данные, a11y — заранее, до генерации.",
  },
];

export interface PromptExercise {
  id: string;
  title: string;
  minutes: number;
  focus: string;
}

export const promptExercises: PromptExercise[] = [
  {
    id: "ex1",
    title: "Переписать промпт лендинга",
    minutes: 12,
    focus: "Границы",
  },
  {
    id: "ex2",
    title: "Добавить структурные ограничения в промпт React-приложения",
    minutes: 15,
    focus: "Компоненты и файлы",
  },
  {
    id: "ex3",
    title: "Сделать промпт формы входа безопаснее",
    minutes: 10,
    focus: "Модель угроз",
  },
];

export const weakVsStrongPrompt = {
  weak: `Сделай нормальный дашборд с графиками. React. Чисто.`,
  strong: `React-дашборд (TypeScript):
- маршрут /dashboard
- графики в отдельной папке компонентов
- mock-данные с типами
- состояния загрузки и пустоты
- без внешних chart-lib, если не оговорено`,
  diffSummary:
    "Сильный промпт называет структуру, состояния и типы. Слабый сводит архитектуру к слову «чисто».",
};

export const splitPromptCompare = {
  a: `Сделай todo на React и Tailwind.`,
  b: `Todo на React (TS):
- TodoApp + TodoList + TodoItem
- состояние в одном месте (опиши стратегию)
- без localStorage, если не просили`,
  question: "Какой промпт даёт более устойчивый код?",
  answer: "B — границы компонентов и стратегия состояния снижают скрытую связность.",
};

export const labFeedback = [
  "Чаще оптимизируешь картинку, а не структуру.",
  "Задай границы компонентов раньше — модель цепляется за именованные швы.",
];
