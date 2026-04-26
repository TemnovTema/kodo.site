"use client";

import { useEffect } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function AboutPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/65 backdrop-blur-[3px]"
        aria-label="Закрыть"
        onClick={onClose}
      />
      <GlassPanel className="relative z-10 w-full max-w-lg rounded-3xl p-6 shadow-2xl shadow-black/50">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="about-title" className="kodo-h3">
              Что такое Kodo
            </h2>
            <p className="mt-2 kodo-p">
              Сценарная среда для технического суждения вокруг кода ИИ: промпт, чтение структуры, хрупкость и
              следующая итерация — с намерением, а не «ещё один чат».
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="kodo-meta rounded-full border border-white/10 px-2 py-1 text-kodo-muted hover:bg-white/[0.06] hover:text-kodo-fg"
          >
            Esc
          </button>
        </div>
        <ul className="kodo-p mt-5 space-y-2 text-kodo-muted">
          <li className="flex gap-2">
            <span className="text-kodo-blue">—</span>
            <span>Не буткемп, не IDE и не пассивное видео.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-kodo-purple">—</span>
            <span>Сравнение, решение, разбор — как у продукта, не как у курса в сетке уроков.</span>
          </li>
        </ul>
      </GlassPanel>
    </div>
  );
}
