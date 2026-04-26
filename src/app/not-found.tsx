import { ProductLinkPrimary } from "@/components/product/buttons";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-kodo-bg px-6 kodo-ambient">
      <p className="kodo-meta font-semibold uppercase tracking-[0.14em] text-kodo-muted">404</p>
      <h1 className="kodo-h1 mt-3 text-center text-kodo-fg">Такого маршрута нет в прототипе</h1>
      <p className="kodo-p mt-3 max-w-md text-center text-kodo-muted">
        Kodo здесь статичен — вернись в рабочую среду или сценарии.
      </p>
      <ProductLinkPrimary href="/dashboard" className="mt-8 min-w-[11rem]">
        В обзор
      </ProductLinkPrimary>
    </div>
  );
}
