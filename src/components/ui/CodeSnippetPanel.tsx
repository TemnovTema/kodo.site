import type { CodeLine, CodeMarker } from "@/types/kodo";
import { taskWorkAreaShell } from "@/components/tasks/tasksHubVisual";

const markerStyles: Record<CodeMarker, string> = {
  fragile: "bg-kodo-yellow/12 border-l-kodo-yellow",
  verbose: "bg-kodo-blue/10 border-l-kodo-blue",
  unclear: "bg-white/[0.03] border-l-white/20",
  acceptable: "bg-kodo-green/10 border-l-kodo-green",
  overcomplicated: "bg-kodo-purple/12 border-l-kodo-purple",
};

const markerLabel: Record<CodeMarker, string> = {
  fragile: "хрупко",
  verbose: "многословно",
  unclear: "неясно",
  acceptable: "ок",
  overcomplicated: "перегружено",
};

export function CodeSnippetPanel({
  file,
  lines,
}: {
  file: string;
  lines: CodeLine[];
}) {
  return (
    <div className={`flex min-h-0 flex-1 flex-col ${taskWorkAreaShell}`}>
      <div className="flex items-center justify-between border-b border-white/[0.055] bg-white/[0.02] px-3 py-2">
        <span className="kodo-meta font-mono text-kodo-muted/90">{file}</span>
        <span className="kodo-meta text-kodo-muted">только чтение</span>
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-white/[0.04] bg-black/25 px-3 py-2">
        <span className="kodo-meta rounded-full border border-kodo-yellow/30 bg-kodo-yellow/10 px-2 py-0.5 uppercase tracking-wide text-kodo-yellow">
          хрупко
        </span>
        <span className="kodo-meta rounded-full border border-kodo-purple/30 bg-kodo-purple/10 px-2 py-0.5 uppercase tracking-wide text-kodo-purple">
          перегружено
        </span>
        <span className="kodo-meta rounded-full border border-kodo-green/30 bg-kodo-green/10 px-2 py-0.5 uppercase tracking-wide text-kodo-green">
          допустимо
        </span>
      </div>
      <div className="kodo-meta min-h-0 flex-1 overflow-auto font-mono leading-6">
        {lines.map((line) => (
          <div
            key={line.n}
            className={`flex border-l-2 border-transparent pr-3 ${
              line.marker ? markerStyles[line.marker] : ""
            }`}
          >
            <span className="kodo-meta w-10 shrink-0 select-none pl-2 text-right text-kodo-muted/80">
              {line.n}
            </span>
            <code className="whitespace-pre pl-3 text-kodo-fg/95">{line.text}</code>
            {line.marker && (
              <span className="kodo-meta ml-auto hidden shrink-0 rounded-full border border-white/10 px-2 py-0.5 uppercase tracking-wide text-kodo-muted lg:inline">
                {markerLabel[line.marker]}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
