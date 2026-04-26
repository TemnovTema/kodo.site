export type ProductNavItem = {
  href: string;
  label: string;
  match: (path: string) => boolean;
};

/** Единый список разделов: сайдбар (desktop) и выдвижное меню (mobile). */
export const PRODUCT_NAV: ProductNavItem[] = [
  { href: "/dashboard", label: "Главная", match: (p) => p === "/dashboard" },
  {
    href: "/tasks",
    label: "Задачи",
    match: (p) =>
      p.startsWith("/tasks") || p.startsWith("/scenarios") || p.startsWith("/review"),
  },
  { href: "/prompt-lab", label: "Лаборатория промта", match: (p) => p.startsWith("/prompt-lab") },
  { href: "/articles", label: "Статьи", match: (p) => p.startsWith("/articles") },
];

export function desktopNavItemClass(active: boolean): string {
  return [
    "kodo-meta block rounded-md border-l-2 py-2 pl-[0.625rem] pr-2 font-medium leading-snug tracking-tight transition-[background-color,border-color,color,transform] duration-150 ease-out",
    active
      ? "border-kodo-blue/65 bg-white/[0.04] text-kodo-fg"
      : "border-transparent text-kodo-muted/90 hover:bg-white/[0.03] hover:text-kodo-fg/90",
  ].join(" ");
}

export function mobileNavItemClass(active: boolean): string {
  return [
    "kodo-meta block w-full rounded-lg border border-transparent py-2.5 pl-3 pr-3 text-left font-medium leading-snug tracking-tight transition-[background-color,border-color,color,transform] duration-150 ease-out active:translate-y-px",
    active
      ? "border-kodo-blue/35 bg-white/[0.06] text-kodo-fg"
      : "text-kodo-muted/90 hover:bg-white/[0.04] hover:text-kodo-fg/90",
  ].join(" ");
}
