import { tasksHubSurface } from "@/components/tasks/tasksHubVisual";

export function PromptPanel({ text }: { text: string }) {
  return (
    <div className={`${tasksHubSurface} overflow-hidden`}>
      <div className="product-meta-quiet kodo-meta border-b border-white/[0.038] px-4 py-2.5 font-semibold uppercase tracking-[0.12em]">
        Исходный промпт
      </div>
      <pre className="kodo-meta max-h-[min(420px,50vh)] overflow-auto p-4 font-mono leading-relaxed text-kodo-fg/95">
        {text}
      </pre>
    </div>
  );
}
