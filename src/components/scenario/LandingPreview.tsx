export function LandingPreview({
  productName,
  hero,
  heroSubcopy,
  features,
  cta,
  testimonial,
  formLabels,
}: {
  productName: string;
  hero: string;
  heroSubcopy?: string;
  features: { title: string; body: string }[];
  cta: string;
  testimonial: { quote: string; author: string };
  formLabels: string[];
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-white/[0.1] bg-gradient-to-b from-zinc-950 via-zinc-950/95 to-black shadow-[0_32px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/[0.06]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/50 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-red-500/80" />
        <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
        <span className="ml-2 font-mono text-[10px] text-zinc-500">превью · статика</span>
      </div>
      <div className="p-4 text-zinc-50">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-xs font-medium tracking-tight">{productName}</span>
          <span className="text-[10px] text-zinc-500">Меню</span>
        </div>
        <header className="py-8">
          <h2 className="text-lg font-semibold leading-snug">{hero}</h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400">
            {heroSubcopy ??
              "Краткий подзаголовок продукта — в макете превью может быть заменён из данных сценария."}
          </p>
          <button
            type="button"
            className="mt-5 rounded-full bg-white px-4 py-2 text-[11px] font-medium text-zinc-950"
          >
            {cta}
          </button>
        </header>
        <section className="space-y-3 pb-8">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 p-4">
              <h3 className="text-xs font-medium">{f.title}</h3>
              <p className="mt-1 text-[11px] text-zinc-500">{f.body}</p>
            </div>
          ))}
        </section>
        <section className="border-t border-white/10 py-6">
          <p className="text-xs italic text-zinc-300">{testimonial.quote}</p>
          <p className="mt-2 text-[10px] text-zinc-500">{testimonial.author}</p>
        </section>
        <section className="border-t border-white/10 py-6">
          <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">Контакт</p>
          <div className="mt-3 space-y-2">
            {formLabels.map((l) => (
              <div
                key={l}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-zinc-500"
              >
                {l}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
