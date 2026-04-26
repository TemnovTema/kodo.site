/**
 * Заголовок страницы продукта — H1 + поддерживающий текст (без eyebrow).
 */
export function PageHeader({
  title,
  description,
  className = "",
  supportClassName = "",
}: {
  title: string;
  description?: string;
  /** Доп. классы на `<header>` (например `max-w-none` для длинной подписи в одну строку). */
  className?: string;
  /** Доп. классы на абзаце описания (например `lg:whitespace-nowrap`). */
  supportClassName?: string;
}) {
  const headWidth = /\bmax-w-none\b/.test(className) ? "" : "max-w-[min(42rem,58ch)]";
  return (
    <header className={["product-page-head", headWidth, className].filter(Boolean).join(" ")}>
      <h1 className="kodo-h1 product-page-title">{title}</h1>
      {description && (
        <p className={["kodo-p", "product-support", supportClassName].filter(Boolean).join(" ")}>{description}</p>
      )}
    </header>
  );
}
