import type { Difficulty } from "@/types/kodo";

/** Идентификаторы форматов задач (технический id; «Сценарии» → «Работа с промтом» в UI). */
export type TaskFormatId = "scenarios" | "fix-code" | "complete-program" | "implement-program";

export type TaskFormatHubEntry = {
  id: TaskFormatId;
  href: string;
  title: string;
  description: string;
};

export const TASK_FORMAT_TITLES: Record<TaskFormatId, string> = {
  scenarios: "Работа с промтом",
  "fix-code": "Исправь код",
  "complete-program": "Допиши программу",
  "implement-program": "Реализуй программу",
};

/** Карточки на хабе «Задачи». */
export const TASK_FORMAT_HUB: TaskFormatHubEntry[] = [
  {
    id: "scenarios",
    href: "/scenarios/ai-landing-page",
    title: "Работа с промтом",
    description: "Разберите промт, ответ модели и итоговый экран в реальном кейсе.",
  },
  {
    id: "fix-code",
    href: "/tasks/fix-code/fix-parity",
    title: "Исправь код",
    description: "Найдите баг, исправьте логику и доведите решение до правильного результата.",
  },
  {
    id: "complete-program",
    href: "/tasks/complete-program/complete-max",
    title: "Допиши программу",
    description: "Завершите начатое решение и соберите рабочую программу по условию.",
  },
  {
    id: "implement-program",
    href: "/tasks/implement-program/impl-palindrome",
    title: "Реализуй программу",
    description: "Решите задачу с нуля и напишите полную реализацию без заготовок.",
  },
];

/** Четыре задания формата «Работа с промтом» → существующие сценарии. */
export const PROMPT_WORK_TASKS: {
  scenarioId: string;
  title: string;
  description: string;
}[] = [
  {
    scenarioId: "ai-landing-page",
    title: "Лендинг AI-продукта: красивый, но недоописанный запрос",
    description:
      "Экран выглядит аккуратно, но запрос к модели остался визуальным и слишком общим — без рамок для контента и структуры.",
  },
  {
    scenarioId: "jsx-marketing-page",
    title: "Чтение JSX: интерфейс выглядит цельно, но структура дублируется",
    description:
      "Секции читаются ровно, пока не смотришь на повторяющиеся блоки и отсутствие композиции — рост контента быстро сделает это хрупким.",
  },
  {
    scenarioId: "task-app-prompt",
    title: "Следующая итерация: что переписать в промте, а не в интерфейсе",
    description:
      "Todo-экран выглядит прилично, но слишком общий. Сильнейший следующий шаг — не косметика кода, а явные рамки в запросе.",
  },
  {
    scenarioId: "fragile-dashboard",
    title: "Промт для дашборда: красиво, но без ограничений",
    description:
      "Модель собрала спокойный dashboard, но решение не задаёт границы по данным, состояниям и поведению компонентов.",
  },
];

export const PROMPT_WORK_SCENARIO_IDS = PROMPT_WORK_TASKS.map((t) => t.scenarioId);

const promptWorkLabels = new Map(
  PROMPT_WORK_TASKS.map((t) => [t.scenarioId, { title: t.title, description: t.description }]),
);

export function getPromptWorkCardCopy(
  scenarioId: string,
): { title: string; description: string } | undefined {
  return promptWorkLabels.get(scenarioId);
}

export type CodingTaskFormatId = Exclude<TaskFormatId, "scenarios">;

/** Стартовая задача формата «код» — те же поля карточки, что у сценария (мета + теги). */
export type StarterTask = {
  id: string;
  title: string;
  description: string;
  /** 2–3 тега, как навыки на сценарной карточке */
  tags: string[];
  timeMinutes: number;
  /** Строка темы: «JavaScript · Базовый» / «Алгоритмы · Базовый» */
  topicLine: string;
  difficulty: Difficulty;
};

const JS_BASE = "JavaScript · Базовый";
const ALGO_BASE = "Алгоритмы · Базовый";

export const STARTER_TASKS: Record<CodingTaskFormatId, StarterTask[]> = {
  "fix-code": [
    {
      id: "fix-parity",
      title: "Исправь проверку чётности",
      description: "Код должен правильно определять, чётное число или нет.",
      tags: ["Логика", "Условия", "Исправление"],
      timeMinutes: 5,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "fix-array-sum",
      title: "Исправь сумму списка",
      description: "Программа должна корректно считать сумму чисел в массиве.",
      tags: ["Массивы", "Логика", "Исправление"],
      timeMinutes: 7,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "fix-max-search",
      title: "Исправь поиск максимума",
      description: "Функция должна находить наибольшее число в списке без ошибок в логике.",
      tags: ["Массивы", "Функции", "Исправление"],
      timeMinutes: 7,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "fix-positive-count",
      title: "Исправь счётчик положительных чисел",
      description: "Программа должна правильно считать, сколько положительных чисел находится в массиве.",
      tags: ["Циклы", "Условия", "Исправление"],
      timeMinutes: 10,
      topicLine: JS_BASE,
      difficulty: "applied",
    },
  ],
  "complete-program": [
    {
      id: "complete-max",
      title: "Дополни функцию max",
      description: "Функция должна возвращать большее из двух чисел.",
      tags: ["Функции", "Условия", "Базовый навык"],
      timeMinutes: 5,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "complete-loop",
      title: "Дополни цикл вывода",
      description: "Программа должна вывести числа от 1 до 5.",
      tags: ["Циклы", "Вывод", "Базовый навык"],
      timeMinutes: 6,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "complete-empty-string",
      title: "Дополни проверку строки",
      description: "Функция должна вернуть true, если строка пустая, и false в остальных случаях.",
      tags: ["Строки", "Условия", "Функции"],
      timeMinutes: 7,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
    {
      id: "complete-sum-to-n",
      title: "Дополни сумму до n",
      description: "Программа должна вычислить сумму чисел от 1 до n.",
      tags: ["Циклы", "Логика", "Базовый навык"],
      timeMinutes: 8,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
  ],
  "implement-program": [
    {
      id: "impl-palindrome",
      title: "Реализуй проверку палиндрома",
      description:
        "Программа должна определить, одинаково ли читается слово слева направо и справа налево.",
      tags: ["Строки", "Логика", "Реализация"],
      timeMinutes: 7,
      topicLine: ALGO_BASE,
      difficulty: "basic",
    },
    {
      id: "impl-vowels",
      title: "Реализуй подсчёт гласных",
      description: "Программа должна посчитать количество гласных в строке.",
      tags: ["Строки", "Циклы", "Реализация"],
      timeMinutes: 8,
      topicLine: ALGO_BASE,
      difficulty: "basic",
    },
    {
      id: "impl-min-array",
      title: "Реализуй поиск минимального числа",
      description: "Программа должна найти минимальное число в массиве.",
      tags: ["Массивы", "Алгоритмы", "Реализация"],
      timeMinutes: 10,
      topicLine: ALGO_BASE,
      difficulty: "applied",
    },
    {
      id: "impl-reverse-string",
      title: "Реализуй разворот строки",
      description: "Программа должна вернуть строку в обратном порядке.",
      tags: ["Строки", "Функции", "Реализация"],
      timeMinutes: 7,
      topicLine: JS_BASE,
      difficulty: "basic",
    },
  ],
};

export function getStarterTask(format: CodingTaskFormatId, taskId: string): StarterTask | undefined {
  return STARTER_TASKS[format].find((t) => t.id === taskId);
}

/** Next task in the same format list, or null if this was the last one. */
export function getNextStarterTaskId(format: CodingTaskFormatId, currentId: string): string | null {
  const list = STARTER_TASKS[format];
  const i = list.findIndex((t) => t.id === currentId);
  if (i < 0 || i >= list.length - 1) return null;
  return list[i + 1]!.id;
}

export function getCodingTaskOrder(
  format: CodingTaskFormatId,
  currentId: string,
): { index: number; total: number; previousId: string | null; nextId: string | null } | null {
  const list = STARTER_TASKS[format];
  const index = list.findIndex((t) => t.id === currentId);
  if (index < 0) return null;

  return {
    index: index + 1,
    total: list.length,
    previousId: index > 0 ? list[index - 1]!.id : null,
    nextId: index < list.length - 1 ? list[index + 1]!.id : null,
  };
}

export function getPromptTaskOrder(
  currentId: string,
): { index: number; total: number; previousId: string | null; nextId: string | null } | null {
  const index = PROMPT_WORK_SCENARIO_IDS.findIndex((id) => id === currentId);
  if (index < 0) return null;

  return {
    index: index + 1,
    total: PROMPT_WORK_SCENARIO_IDS.length,
    previousId: index > 0 ? PROMPT_WORK_SCENARIO_IDS[index - 1]! : null,
    nextId: index < PROMPT_WORK_SCENARIO_IDS.length - 1 ? PROMPT_WORK_SCENARIO_IDS[index + 1]! : null,
  };
}

export function isCodingTaskFormat(id: string): id is CodingTaskFormatId {
  return id === "fix-code" || id === "complete-program" || id === "implement-program";
}
