export const dashboardInsights = [
  {
    id: "i1",
    text: "Когда UI блестит, структурные проблемы часто остаются за кадром.",
  },
  {
    id: "i2",
    text: "Ограничения в промпте можно усилить — сначала границы, потом «премиально».",
  },
  {
    id: "i3",
    text: "Безопасность в мелких формах требует повторения — доверие прячется в деталях.",
  },
];

export const todayFocus = {
  title: "Фокус дня",
  body: "Ищи в JSX дубли ориентиров и неявную модель данных — до споров про «красиво».",
  skill: "Чтение кода",
};

export type HomeRhythm = {
  label: string;
  streakDays: number;
  streakLine: string;
  support: string;
  /** Сколько делений в спокойном мотиве «неделя» (заполнено первые `streakDays`). */
  rhythmSegments: number;
};

/** Спокойный сигнал ритма на главной (без «наград» и громкой геймификации). */
export const homeRhythm: HomeRhythm = {
  label: "РИТМ",
  streakDays: 3,
  streakLine: "дня подряд",
  support: "Один сценарий в день — ровный темп.",
  rhythmSegments: 7,
};
