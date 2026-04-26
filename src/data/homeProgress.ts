/** Компактные сигналы прогресса на главной (демо-значения; позже — из профиля). */
export type HomeProgressLine = {
  id: string;
  label: string;
  status: string;
  percent: number;
};

export const homeProgressLines: HomeProgressLine[] = [
  { id: "prompting", label: "Промптинг", status: "растёт", percent: 62 },
  { id: "code-reading", label: "Чтение кода", status: "стабильно", percent: 48 },
  { id: "improvement", label: "Улучшение", status: "точечно", percent: 35 },
  { id: "risk", label: "Чувство риска", status: "в фокусе", percent: 41 },
];
