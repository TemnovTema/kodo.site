/**
 * Краткая сводка для хаба «Задачи» (демо; позже — из профиля / прогресса).
 * Ритм недели берётся с главной: `homeRhythm` + `HomeRhythmPanel`.
 */
export type TasksHubStats = {
  solvedLabel: string;
  levelLabel: string;
};

export const tasksHubStats: TasksHubStats = {
  solvedLabel: "12",
  levelLabel: "Начинающий",
};
