import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { ProductLinkPrimary } from "@/components/product/buttons";
import { StatusLabel } from "@/components/product/chips";
import { PageHeader } from "@/components/ui/PageHeader";
import { AppShell } from "@/components/layout/AppShell";
import { HomeRhythmPanel } from "@/components/dashboard/HomeRhythmPanel";
import { HomeProgressBlock } from "@/components/dashboard/HomeProgressBlock";
import { ArticlePreviewCard } from "@/components/dashboard/ArticlePreviewCard";
import { homeRhythm } from "@/data/dashboard";
import { articles } from "@/data/articlesV2";
import { homeProgressLines } from "@/data/homeProgress";
import { scenarios } from "@/data/scenarios";

const recommended = scenarios.find((s) => s.id === "ai-landing-page")!;
const homeArticles = articles.slice(0, 2);
const homeRhythmCopy = { ...homeRhythm, support: "Один сценарий в день — темп без перегруза." };
const homeProgressCopy = homeProgressLines.map((line) => {
  if (line.id === "prompting") return { ...line, status: "растёт" };
  if (line.id === "code-reading") return { ...line, status: "ровно" };
  if (line.id === "improvement") return { ...line, status: "укрепляется" };
  if (line.id === "risk") return { ...line, status: "в работе" };
  return line;
});

export default function DashboardPage() {
  return (
    <AppShell>
      <ProductPageFrame width="wide">
        <div className="product-home">
          <PageHeader
            title="Здравствуйте"
            description="Чем займёмся сегодня?"
          />

          <section className="product-section">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,16fr)_minmax(0,9fr)] lg:items-stretch lg:gap-5 xl:gap-6 2xl:grid-cols-[minmax(0,17fr)_minmax(0,9fr)]">
              <div className="flex min-h-0 min-w-0 flex-col lg:h-full">
                <div className="product-card-hero flex h-full min-h-0 flex-col">
                  <div className="product-card-hero-inner flex min-h-0 flex-1 flex-col">
                    <div className="flex flex-wrap items-center gap-3">
                      <StatusLabel>Следующий шаг</StatusLabel>
                      <span className="kodo-meta product-meta-quiet">~18 мин · Маркетинг · React</span>
                    </div>
                    <h2 className="product-hero-title kodo-h2">Лендинг AI-продукта: аккуратный экран, слабый запрос</h2>
                    <p className="kodo-p mt-3 product-body">
                      Разберите промт, найдите слабые места и сформулируйте улучшения.
                    </p>
                    <div className="mt-7 w-full max-w-xl min-w-0 xl:mt-8 xl:max-w-[26rem]">
                      <ProductLinkPrimary
                        href={`/scenarios/${recommended.id}`}
                        className="!h-11 min-h-[2.75rem] w-full min-w-0 max-w-full justify-center border border-kodo-blue/28 px-8 !shadow-[0_0_14px_rgba(96,135,194,0.1)] hover:border-kodo-blue/36 hover:!shadow-[0_0_18px_rgba(96,135,194,0.14)] sm:max-w-[22rem] xl:!h-12 xl:px-10 xl:text-[0.96rem] xl:sm:max-w-[24rem]"
                      >
                        Открыть задачу
                      </ProductLinkPrimary>
                    </div>
                  </div>
                </div>
              </div>
              <div className="min-h-0 min-w-0 lg:flex lg:h-full lg:flex-col">
                <HomeRhythmPanel data={homeRhythmCopy} />
              </div>
            </div>
          </section>

          <section className="product-section-lg" aria-labelledby="home-progress-title">
            <div>
              <h2 id="home-progress-title" className="kodo-h3 home-section-title">
                Прогресс
              </h2>
              <p className="kodo-p home-section-intro">Что сейчас растёт, а что требует внимания.</p>
            </div>
            <div className="mt-5">
              <HomeProgressBlock lines={homeProgressCopy} />
            </div>
          </section>

          <section className="product-section-lg" aria-labelledby="home-articles-title">
            <div>
              <h2 id="home-articles-title" className="kodo-h3 home-section-title">
                Статьи
              </h2>
              <p className="kodo-p home-section-intro">Промпты, код и разбор решений — коротко и по делу.</p>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-2 lg:gap-7 xl:mt-7 xl:gap-8">
              {homeArticles.map((a) => (
                <ArticlePreviewCard key={a.slug} article={a} href={`/articles/${a.slug}`} variant="editorial" />
              ))}
            </div>
          </section>
        </div>
      </ProductPageFrame>
    </AppShell>
  );
}
