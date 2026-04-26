/** Единый трёхшаговый поток суждения — вопросы фиксированы, варианты задаются в сценарии. */
export const JUDGMENT_STEP_LABELS = ["Диагноз", "Причина", "Следующий шаг"] as const;

export const JUDGMENT_QUESTIONS = [
  "Что здесь слабее всего на уровне реализации?",
  "Почему это важнее остальных проблем?",
  "Что нужно исправить первым в следующей итерации?",
] as const;

export type ConfidenceLevel = "low" | "mid" | "high";

export const CONFIDENCE_OPTIONS: { id: ConfidenceLevel; label: string }[] = [
  { id: "low", label: "Не уверен" },
  { id: "mid", label: "Скорее уверен" },
  { id: "high", label: "Уверен" },
];
