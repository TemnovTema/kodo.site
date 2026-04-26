import Image from "next/image";
import Link from "next/link";
import type { ArticleSummary } from "@/data/articlesV2";
import { articleCoverClass } from "@/data/articlesV2";

type Variant = "default" | "editorial" | "landing";

export function ArticlePreviewCard({
  article,
  href,
  variant = "default",
}: {
  article: ArticleSummary;
  href: string;
  variant?: Variant;
}) {
  const isLanding = variant === "landing";
  const isEditorial = variant === "editorial";
  const coverClass = isLanding
    ? "article-cover-placeholder relative aspect-[2.15/1] min-h-[7.75rem] w-full sm:aspect-[2.2/1] sm:min-h-[8.75rem]"
    : isEditorial
      ? "article-cover-placeholder relative aspect-[2.25/1] min-h-[10rem] w-full sm:min-h-[11.5rem]"
      : "article-cover-placeholder relative aspect-[16/9] min-h-[10rem] w-full sm:min-h-[11.25rem]";

  const mastread = Boolean(article.mastread);

  const shell = isLanding
    ? `group flex flex-col overflow-hidden rounded-2xl border border-white/[0.042] bg-gradient-to-b from-white/[0.03] via-white/[0.012] to-[rgba(8,8,11,0.96)] shadow-[inset_0_1px_0_rgba(255,255,255,0.022)] transition-[border-color,box-shadow,transform] duration-180 ease-out hover:border-white/[0.055] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.028),0_14px_44px_rgba(0,0,0,0.28)] ${
        mastread ? "ring-1 ring-inset ring-kodo-blue/10 hover:ring-kodo-blue/14" : ""
      }`
    : `group flex flex-col overflow-hidden rounded-[20px] border bg-gradient-to-b from-white/[0.035] to-[rgba(8,8,11,0.9)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-[border-color,box-shadow,transform] duration-180 ease-out hover:shadow-[0_20px_56px_rgba(0,0,0,0.38)] motion-safe:hover:-translate-y-[1px] ${
        mastread
          ? isEditorial
            ? "border-white/[0.062] hover:border-white/[0.085]"
            : "border-kodo-blue/22 ring-1 ring-inset ring-kodo-blue/12 hover:border-kodo-blue/30"
          : isEditorial
            ? "border-white/[0.058] hover:border-white/[0.082]"
            : "border-white/[0.08] hover:border-white/[0.1]"
      } ${isEditorial ? "lg:min-h-[20.5rem]" : ""}`;

  const imageOverlay = isLanding
    ? "absolute inset-0 bg-gradient-to-b from-[rgba(5,6,9,0.08)] via-[rgba(5,6,9,0.22)] to-[rgba(6,7,10,0.58)]"
    : isEditorial
      ? "absolute inset-0 bg-[linear-gradient(180deg,rgba(2,3,6,0.04)_0%,rgba(4,5,9,0.32)_100%)]"
      : "absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.42)_100%)]";

  return (
    <Link href={href} className={shell}>
      <div className={`${coverClass} relative overflow-hidden`} aria-hidden>
        {article.coverImage ? (
          <Image
            src={article.coverImage}
            alt=""
            fill
            className={`object-cover object-center ${isLanding ? "opacity-[0.88] transition-[opacity,transform] duration-220 ease-out group-hover:opacity-[0.94] group-hover:scale-[1.01]" : "transition-transform duration-220 ease-out group-hover:scale-[1.01]"}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 520px"
            quality={80}
          />
        ) : (
          <div className={`absolute inset-0 ${articleCoverClass(article.coverVariant)}`} />
        )}
        <div className={imageOverlay} />
        {mastread && (
          <span
            className={`kodo-meta absolute left-3 top-2.5 z-[2] whitespace-nowrap rounded-full border px-2 py-0.5 font-medium uppercase tracking-[0.1em] ${
              isLanding
                ? "border-kodo-blue/28 bg-kodo-blue/[0.12] text-kodo-fg/90 shadow-none"
                : isEditorial
                  ? "border-kodo-blue/28 bg-kodo-blue/[0.11] text-kodo-fg/90 shadow-none"
                  : "border-kodo-blue/40 bg-kodo-blue/[0.18] px-2.5 py-1 font-semibold tracking-[0.14em] text-kodo-fg/95 shadow-[0_0_20px_rgba(96,135,194,0.12)]"
            }`}
          >
            Мастрид
          </span>
        )}
        {!isEditorial && !isLanding && (
          <span className="kodo-meta absolute bottom-3 left-4 font-medium uppercase tracking-[0.14em] text-white/35">
            Обложка
          </span>
        )}
      </div>
      <div
        className={`flex flex-1 flex-col ${
          isLanding
            ? "gap-1.5 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4"
            : isEditorial
              ? "gap-2 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4"
              : "gap-1.5 px-4 pb-5 pt-4 sm:px-5 sm:pb-5 sm:pt-4"
        }`}
      >
        <h3
          className={`text-kodo-fg ${
            isLanding
              ? "text-[1.0625rem] font-semibold leading-snug tracking-tight sm:text-lg"
              : isEditorial
                ? "text-[1.08rem] font-semibold leading-snug tracking-tight sm:text-[1.2rem]"
                : "kodo-h3"
          }`}
        >
          {article.title}
        </h3>
        {!isEditorial && (
          <p className={`kodo-card-copy leading-relaxed ${isEditorial || isLanding ? "line-clamp-2" : "line-clamp-2"}`}>
            {article.excerpt}
          </p>
        )}
        {!isLanding && !isEditorial && <p className="kodo-card-copy kodo-card-copy--secondary mt-1 line-clamp-2">{article.lead}</p>}
        {article.meta && (
          <p
            className={`mt-auto w-fit ${
              isLanding
                ? "kodo-meta-chip pt-0.5 text-[0.6875rem] text-kodo-muted/88"
                : isEditorial
                  ? "kodo-meta pt-1 text-[0.74rem] font-medium tracking-[0.015em] text-kodo-muted/78"
                  : "kodo-meta-chip pt-1"
            }`}
          >
            {article.meta}
          </p>
        )}
      </div>
    </Link>
  );
}
