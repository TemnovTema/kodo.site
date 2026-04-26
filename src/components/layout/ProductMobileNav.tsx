"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { KodoLogoMark } from "@/components/layout/KodoLogo";
import { mobileNavItemClass, PRODUCT_NAV } from "@/components/layout/productNavConfig";
import { useKodoDisplayName } from "@/hooks/useKodoDisplayName";

export function ProductMobileNav() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const open = openPathname === pathname;
  const displayName = useKodoDisplayName();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex min-h-12 items-center justify-between gap-3 border-b border-white/[0.06] bg-kodo-bg/95 px-4 py-2 backdrop-blur-sm lg:hidden">
        <div className="min-w-0 shrink-0">
          <KodoLogoMark href="/dashboard" size="compact" />
        </div>
        <button
          type="button"
          className="flex h-10 min-w-[2.5rem] shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] text-kodo-fg transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:bg-white/[0.07] active:translate-y-px"
          aria-expanded={open}
          aria-controls="product-mobile-drawer"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpenPathname((v) => (v === pathname ? null : pathname))}
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" id="product-mobile-drawer">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Закрыть меню"
            onClick={() => setOpenPathname(null)}
          />
          <nav
            className="absolute bottom-0 left-0 top-12 flex w-[min(19rem,88vw)] flex-col border-r border-white/[0.08] bg-kodo-bg shadow-[8px_0_40px_rgba(0,0,0,0.45)]"
            aria-label="Разделы продукта"
          >
            <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-3 py-3">
              {PRODUCT_NAV.map(({ href, label, match }) => {
                const active = match(pathname);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={mobileNavItemClass(active)}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPathname(null)}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
            <div
              className="shrink-0 border-t border-white/[0.06] px-3 py-3"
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
                <span className="min-w-0 truncate kodo-meta font-medium leading-snug text-kodo-muted/95">
                  {displayName}
                </span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
