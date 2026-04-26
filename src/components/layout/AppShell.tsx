"use client";

import { ProductMobileNav } from "./ProductMobileNav";
import { ProductSidebar } from "./ProductSidebar";

export function AppShell({
  children,
  navVariant = "product",
}: {
  children: React.ReactNode;
  /** product — сайдбар и мобильная шапка; none — только контент */
  navVariant?: "product" | "none";
}) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {navVariant === "product" ? (
        <>
          <ProductMobileNav />
          <ProductSidebar />
          <main className="min-h-screen min-h-0 min-w-0 flex-1 pt-14 lg:pl-44 lg:pt-0">{children}</main>
        </>
      ) : (
        <main className="min-w-0 flex-1">{children}</main>
      )}
    </div>
  );
}
