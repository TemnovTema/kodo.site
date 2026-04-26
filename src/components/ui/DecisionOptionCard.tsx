"use client";

export function DecisionOptionCard({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        "kodo-p flex min-h-[2.75rem] w-full items-start rounded-2xl border px-4 py-3 text-left leading-snug transition sm:min-h-0 sm:items-center sm:py-3.5",
        selected
          ? "border-kodo-blue/42 bg-kodo-blue/[0.1] text-kodo-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          : "border-white/[0.08] bg-white/[0.02] text-kodo-muted hover:border-kodo-blue/22 hover:bg-white/[0.04] hover:text-kodo-fg",
      ].join(" ")}
    >
      <span className="flex items-start gap-3">
        <span
          className={[
            "mt-0.5 h-4 w-4 shrink-0 rounded-full border transition",
            selected
              ? "border-kodo-blue/70 bg-kodo-blue/[0.35] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
              : "border-white/20 bg-transparent",
          ].join(" ")}
          aria-hidden
        />
        {label}
      </span>
    </button>
  );
}
