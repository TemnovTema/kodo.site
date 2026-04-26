"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { KodoLogoMark } from "@/components/layout/KodoLogo";
import { desktopNavItemClass, PRODUCT_NAV } from "@/components/layout/productNavConfig";
import { useKodoDisplayName } from "@/hooks/useKodoDisplayName";

export function ProductSidebar() {
  const pathname = usePathname();
  const displayName = useKodoDisplayName();

  return (
    <aside
      className="hidden w-44 flex-col border-r border-white/[0.06] bg-kodo-bg lg:fixed lg:left-0 lg:top-0 lg:z-20 lg:flex lg:h-dvh lg:max-h-dvh lg:overflow-y-auto lg:overscroll-contain"
      aria-label="Навигация продукта"
    >
      <div className="flex flex-col px-3 pb-3 pt-5 sm:px-3.5 sm:pt-6">
        <div className="flex justify-start pl-[2px]">
          <KodoLogoMark href="/dashboard" size="compact" />
        </div>
        <div className="mt-5 h-px w-full bg-white/[0.07]" aria-hidden />
      </div>

      <nav className="flex min-h-0 flex-1 flex-col gap-0.5 px-2 pb-3 sm:px-2.5" aria-label="Разделы">
        {PRODUCT_NAV.map(({ href, label, match }) => {
          const active = match(pathname);
          return (
            <Link key={href} href={href} className={desktopNavItemClass(active)} aria-current={active ? "page" : undefined}>
              {label}
            </Link>
          );
        })}
      </nav>

      <div
        className="shrink-0 border-t border-white/[0.06] px-3 py-4 sm:px-3.5 sm:py-[1.125rem]"
        role="group"
        aria-label="Текущий пользователь"
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-kodo-muted/80"
            aria-hidden
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-90" aria-hidden>
              <path
                d="M12 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM5 20.5v-.5a5.5 5.5 0 0 1 5.5-5.5h3a5.5 5.5 0 0 1 5.5 5.5v.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="min-w-0 truncate kodo-meta font-medium leading-snug text-kodo-muted/95">{displayName}</span>
        </div>
      </div>
    </aside>
  );
}
