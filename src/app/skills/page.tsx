import { AppShell } from "@/components/layout/AppShell";
import { ProductLinkSecondary } from "@/components/product/buttons";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { PageHeader } from "@/components/ui/PageHeader";
import { MetricBar } from "@/components/ui/MetricBar";
import { skillMetrics, weakZones } from "@/data/skills";
import { scenarios } from "@/data/scenarios";

const rec = ["login-security", "fragile-dashboard", "jsx-marketing-page"];

export default function SkillsPage() {
  return (
    <AppShell>
      <ProductPageFrame width="narrow">
        <PageHeader
          title="Профиль навыков"
          description="Сигналы прогресса после сценариев — сжато, по делу, с упором на зоны роста."
        />

        <div className="product-section space-y-4">
          {skillMetrics.slice(0, 3).map((s) => (
            <div key={s.id} className="product-card-signal">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="kodo-h3">{s.label}</div>
                  <p className="mt-1 product-body">{s.short}</p>
                </div>
                <p className="product-meta-quiet shrink-0">{s.level}</p>
              </div>
              <div className="mt-4">
                <MetricBar label="Оценка" value={s.score} />
              </div>
            </div>
          ))}
        </div>

        <section className="product-section-lg">
          <h2 className="kodo-h3 product-section-title">Зоны внимания</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {weakZones.slice(0, 2).map((w) => (
              <div key={w.id} className="product-insight">
                <p className="product-body">{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="product-section-lg">
          <h2 className="kodo-h3 product-section-title">Следующие шаги</h2>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {rec.map((id) => {
              const s = scenarios.find((x) => x.id === id)!;
              return (
                <ProductLinkSecondary key={id} href={`/scenarios/${id}`}>
                  {s.title}
                </ProductLinkSecondary>
              );
            })}
          </div>
        </section>
      </ProductPageFrame>
    </AppShell>
  );
}
