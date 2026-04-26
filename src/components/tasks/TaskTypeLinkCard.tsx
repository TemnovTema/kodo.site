import Link from "next/link";

export type TaskHubCardAccent = "purple" | "yellow" | "green" | "blue";

const accentClass: Record<TaskHubCardAccent, string> = {
  purple:
    "border-kodo-purple/16 bg-gradient-to-br from-kodo-purple/[0.15] via-white/[0.026] to-[rgba(8,8,11,0.98)] shadow-[inset_0_1px_0_rgba(255,255,255,0.038),0_14px_40px_rgba(0,0,0,0.28)] hover:border-kodo-purple/28 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_16px_44px_rgba(0,0,0,0.32),0_0_0_1px_rgba(162,100,157,0.06)] focus-visible:outline-kodo-purple/40",
  yellow:
    "border-kodo-yellow/14 bg-gradient-to-br from-kodo-yellow/[0.11] via-white/[0.024] to-[rgba(8,8,11,0.98)] shadow-[inset_0_1px_0_rgba(255,255,255,0.036),0_14px_40px_rgba(0,0,0,0.28)] hover:border-kodo-yellow/26 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.044),0_16px_44px_rgba(0,0,0,0.32),0_0_0_1px_rgba(219,160,63,0.055)] focus-visible:outline-kodo-yellow/40",
  green:
    "border-kodo-green/15 bg-gradient-to-br from-kodo-green/[0.12] via-white/[0.024] to-[rgba(8,8,11,0.98)] shadow-[inset_0_1px_0_rgba(255,255,255,0.036),0_14px_40px_rgba(0,0,0,0.28)] hover:border-kodo-green/26 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.044),0_16px_44px_rgba(0,0,0,0.32),0_0_0_1px_rgba(120,180,140,0.055)] focus-visible:outline-kodo-green/40",
  blue:
    "border-kodo-blue/15 bg-gradient-to-br from-kodo-blue/[0.12] via-white/[0.024] to-[rgba(8,8,11,0.98)] shadow-[inset_0_1px_0_rgba(255,255,255,0.036),0_14px_40px_rgba(0,0,0,0.28)] hover:border-kodo-blue/26 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.044),0_16px_44px_rgba(0,0,0,0.32),0_0_0_1px_rgba(96,135,194,0.06)] focus-visible:outline-kodo-blue/40",
};

const topGlowClass: Record<TaskHubCardAccent, string> = {
  purple: "from-kodo-purple/40 via-kodo-purple/16 to-transparent",
  yellow: "from-kodo-yellow/38 via-kodo-yellow/14 to-transparent",
  green: "from-kodo-green/38 via-kodo-green/15 to-transparent",
  blue: "from-kodo-blue/40 via-kodo-blue/16 to-transparent",
};

const modeStripeClass: Record<TaskHubCardAccent, string> = {
  purple: "bg-kodo-purple/30",
  yellow: "bg-kodo-yellow/28",
  green: "bg-kodo-green/28",
  blue: "bg-kodo-blue/28",
};

const ctaShellClass: Record<TaskHubCardAccent, string> = {
  purple:
    "border-white/[0.06] bg-white/[0.03] group-hover:border-kodo-purple/20 group-hover:bg-kodo-purple/[0.075] group-hover:shadow-[0_0_12px_rgba(162,100,157,0.045)]",
  yellow:
    "border-white/[0.06] bg-white/[0.03] group-hover:border-kodo-yellow/18 group-hover:bg-kodo-yellow/[0.068] group-hover:shadow-[0_0_12px_rgba(219,160,63,0.04)]",
  green:
    "border-white/[0.06] bg-white/[0.03] group-hover:border-kodo-green/18 group-hover:bg-kodo-green/[0.068] group-hover:shadow-[0_0_12px_rgba(120,180,140,0.04)]",
  blue:
    "border-white/[0.06] bg-white/[0.03] group-hover:border-kodo-blue/20 group-hover:bg-kodo-blue/[0.075] group-hover:shadow-[0_0_12px_rgba(96,135,194,0.045)]",
};

export function TaskTypeLinkCard({
  href,
  title,
  description,
  meta,
  coverSrc,
  accent = "blue",
  leadCard = false,
  className = "",
}: {
  href: string;
  title: string;
  description: string;
  meta?: string;
  /** Cover preview in the top slot (optional; card stays cover-ready without it). */
  coverSrc?: string;
  accent?: TaskHubCardAccent;
  /** Первая карточка на хабе «Задачи» — чуть теплее тон, без усиления обводки. */
  leadCard?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group ui-radius-lg relative flex h-full min-h-[224px] flex-col overflow-hidden border p-0 text-left transition-[border-color,box-shadow,transform,filter] duration-150 ease-out sm:min-h-[238px] xl:min-h-[258px] ${accentClass[accent]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:group-hover:-translate-y-0.5 ${leadCard ? "brightness-[1.012]" : ""} ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${topGlowClass[accent]} via-45% to-transparent opacity-[0.55]`}
        aria-hidden
      />

      {/* Верхняя зона: слот под будущий cover/preview (без реального изображения на этом этапе). */}
      <div className="relative min-h-[92px] border-b border-white/[0.04] bg-gradient-to-br from-white/[0.018] via-white/[0.01] to-transparent sm:min-h-[104px] xl:min-h-[116px]">
        {coverSrc ? (
          <>
            <img src={coverSrc} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,11,0.08)_0%,rgba(8,8,11,0.34)_100%)]" />
          </>
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_0%,rgba(255,255,255,0.06),transparent_72%)] opacity-70" />
        <span
          className={`pointer-events-none absolute left-4 top-3 h-[2.1rem] w-0.5 rounded-full sm:left-5 sm:h-[2.4rem] xl:left-6 xl:top-4 ${modeStripeClass[accent]}`}
          aria-hidden
        />
      </div>

      {/* Нижняя зона: слева контент, справа мета + действие. */}
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5 xl:p-6">
        <div className="flex min-h-0 flex-1 flex-col gap-3 sm:grid sm:grid-cols-[minmax(0,1fr)_11rem] sm:gap-x-5 sm:gap-y-2.5 xl:grid-cols-[minmax(0,1fr)_11.25rem]">
          <h2 className="min-w-0 text-lg font-semibold leading-snug tracking-tight text-kodo-fg sm:text-xl xl:text-[1.34rem]">
            {title}
          </h2>
          {meta ? (
            <p
              className="truncate whitespace-nowrap text-right text-[0.7rem] font-medium leading-none tracking-tight text-kodo-muted/74 sm:self-center"
              title={meta}
            >
              {meta}
            </p>
          ) : (
            <span aria-hidden />
          )}

          <p className="kodo-card-copy line-clamp-2 max-w-prose leading-relaxed text-kodo-muted/86">{description}</p>
          <div className="flex justify-end sm:self-start">
            <span
              className={`inline-flex h-10 w-[11rem] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-sm font-medium text-kodo-fg/86 transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px xl:h-11 xl:w-[11.25rem] xl:px-5.5 xl:text-[0.95rem] ${ctaShellClass[accent]}`}
            >
              Начать
              <span className="opacity-80 transition-transform duration-150 ease-out group-hover:translate-x-0.5" aria-hidden>
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
