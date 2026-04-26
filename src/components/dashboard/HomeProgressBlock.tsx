import type { HomeProgressLine } from "@/data/homeProgress";
import { ProductLinkSecondary } from "@/components/product/buttons";

const track = "bg-kodo-blue/[0.075]";
const fill =
  "bg-gradient-to-r from-kodo-blue/42 to-kodo-blue/28 shadow-[0_0_10px_rgba(96,135,194,0.07)]";

export function HomeProgressBlock({ lines }: { lines: HomeProgressLine[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.042] bg-gradient-to-b from-white/[0.034] via-white/[0.014] to-[rgba(8,8,11,0.97)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.022)] sm:p-5 xl:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-4 xl:gap-x-10 xl:gap-y-5">
        {lines.map((line) => {
          const w = Math.min(100, Math.max(0, line.percent));
          return (
            <div key={line.id} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className="kodo-h3 text-kodo-fg/95">{line.label}</span>
                <span className="kodo-meta shrink-0 tabular-nums text-kodo-muted/85">
                  {line.status} · {line.percent}%
                </span>
              </div>
              <div className={`mt-2.5 h-[5px] overflow-hidden rounded-full ${track}`}>
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${w}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex border-t border-white/[0.028] pt-5 xl:mt-7 xl:pt-6">
        <ProductLinkSecondary
          href="/progress"
          className="border-white/[0.055] bg-white/[0.03] hover:border-kodo-blue/22"
        >
          Подробнее
        </ProductLinkSecondary>
      </div>
    </div>
  );
}
