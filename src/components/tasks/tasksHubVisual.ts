/**
 * Визуальная система хаба «Задачи» — общие токены для внутренних экранов задач.
 * Источник правды: {@link TasksHubStats}, карточки {@link TaskTypeLinkCard}, чипы языка на `/tasks`.
 */

/** Основная спокойная панель (как блок «Решено / Уровень» на хабе). */
export const tasksHubSurface =
  "ui-radius-lg ui-surface-card";

export const tasksHubSurfacePadded = `${tasksHubSurface} p-3.5 sm:p-4`;

/** Навигация по цепочке задач. */
export const taskSequenceNavShell = `${tasksHubSurface} px-3 py-2.5 sm:px-4`;

/** Мета-чипы как в нижней зоне карточки формата на хабе. */
export const tasksHubMetaChip =
  "kodo-meta ui-radius-pill inline-flex items-center ui-surface-control px-2.5 py-0.5 font-medium text-kodo-muted/86";

/** Основной CTA — уверенный, без «кричащей» заливки. */
export const taskPrimaryCta =
  "ui-radius-pill inline-flex h-10 items-center justify-center border border-kodo-blue/30 bg-kodo-blue/[0.13] px-5 text-sm font-semibold text-kodo-fg shadow-[0_0_10px_rgba(96,135,194,0.05)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-kodo-blue/38 hover:bg-kodo-blue/[0.18] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kodo-blue/35 disabled:cursor-not-allowed disabled:border-white/[0.055] disabled:bg-white/[0.04] disabled:text-kodo-muted/45 disabled:shadow-none";

/** Вторичное действие. */
export const taskSecondaryCta =
  "ui-radius-pill inline-flex h-10 items-center justify-center ui-surface-control px-5 text-sm font-medium text-kodo-muted/90 transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-kodo-blue/18 hover:bg-white/[0.04] hover:text-kodo-fg/95 active:translate-y-px";

/** Третичное действие (текстовая ссылка-кнопка). */
export const taskTertiaryCta =
  "ui-radius-pill inline-flex h-10 w-full items-center justify-center px-4 text-sm font-medium text-kodo-muted transition-[background-color,color,transform] duration-150 ease-out hover:bg-white/[0.026] hover:text-kodo-fg/88 active:translate-y-px sm:w-auto";

/** Крошки в навигации цепочки. */
export const taskNavLinkQuiet =
  "kodo-meta ui-radius-pill inline-flex items-center ui-surface-control px-3 py-1.5 text-kodo-muted transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-white/[0.085] hover:text-kodo-fg active:translate-y-px";

export const taskNavLinkActive =
  "kodo-meta ui-radius-pill inline-flex items-center border border-kodo-blue/30 bg-kodo-blue/[0.12] px-3 py-1.5 font-medium text-kodo-fg shadow-[0_0_10px_rgba(96,135,194,0.04)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-kodo-blue/38 hover:bg-kodo-blue/[0.16] active:translate-y-px";

/** Рабочая зона кода / превью — лёгкая рамка без «сигнальной» синей кромки. */
export const taskWorkAreaShell =
  "ui-radius-lg overflow-hidden border border-white/[0.055] bg-kodo-ink/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.026)]";
