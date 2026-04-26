"use client";

const labels = ["Промпт", "Чтение", "Риски", "Итерация", "Архитектура"];

/** Normalized 0–1 values for mock visualization */
const values = [0.62, 0.58, 0.54, 0.6, 0.49];

function polar(ix: number, r: number, cx: number, cy: number) {
  const angle = (-Math.PI / 2 + (ix * 2 * Math.PI) / labels.length) % (2 * Math.PI);
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
}

export function SkillRadar() {
  const cx = 120;
  const cy = 110;
  const maxR = 78;
  const pts = values.map((v, i) => polar(i, v * maxR, cx, cy));
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-kodo-surface/60 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/[0.04]">
      <p className="kodo-meta font-semibold uppercase tracking-[0.2em] text-kodo-muted">
        Карта суждения
      </p>
      <svg viewBox="0 0 240 220" className="mx-auto mt-6 h-auto w-full max-w-sm">
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <polygon
            key={t}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            points={labels
              .map((_, i) => polar(i, t * maxR, cx, cy))
              .map((p) => `${p[0]},${p[1]}`)
              .join(" ")}
          />
        ))}
        <path
          d={d}
          fill="rgba(96,135,194,0.18)"
          stroke="rgba(96,135,194,0.85)"
          strokeWidth="1.5"
        />
        {labels.map((lab, i) => {
          const [x, y] = polar(i, maxR + 18, cx, cy);
          return (
            <text
              key={lab}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fontSize: "var(--kodo-text-meta)", fill: "var(--kodo-muted)" }}
            >
              {lab}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
