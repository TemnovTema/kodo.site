import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { articles, articleCoverClass, getArticleBySlug } from "@/data/articlesV2";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <AppShell>
      <ProductPageFrame width="narrow">
        <article className="product-home">
          <Link
            href="/articles"
            className="kodo-p inline-flex font-medium text-kodo-muted transition hover:text-kodo-fg/90"
          >
            ← Все статьи
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2 gap-y-2">
              <h1 className="kodo-h1 product-page-title">{article.title}</h1>
              {article.mastread && (
                <span className="kodo-meta shrink-0 whitespace-nowrap rounded-full border border-kodo-blue/42 bg-kodo-blue/[0.12] px-2.5 py-1 font-semibold uppercase tracking-[0.14em] text-kodo-fg/95">
                  Мастрид
                </span>
              )}
            </div>
            <p className="kodo-p mt-3 max-w-[min(40rem,58ch)] text-kodo-muted/95">{article.excerpt}</p>
            {article.meta && <p className="kodo-meta-chip mt-3">{article.meta}</p>}
          </header>

          <div className="article-cover-placeholder relative mt-8 aspect-[16/10] w-full min-w-0 overflow-hidden rounded-[18px] border border-white/[0.08] sm:aspect-[21/9]">
            {article.coverImage ? (
              <Image
                src={article.coverImage}
                alt=""
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, min(720px, 85vw)"
                priority
                quality={82}
              />
            ) : (
              <div className={`absolute inset-0 ${articleCoverClass(article.coverVariant)}`} />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.4)_100%)]" />
            <span className="kodo-meta absolute bottom-4 left-5 font-medium uppercase tracking-[0.12em] text-white/50">
              {article.coverImage ? "Обложка" : "Обложка · плейсхолдер"}
            </span>
          </div>

          <div className="article-prose product-section mt-10">
            <p className="article-lead">{article.lead}</p>
            {article.introParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {article.sections.map((section, idx) => (
              <section key={idx} className={idx === 0 ? "mt-8" : "mt-10"}>
                <h2 className="kodo-h2">{section.heading}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </section>
            ))}
            <p className="article-closing mt-10 border-t border-white/[0.08] pt-8">{article.closing}</p>
          </div>

          <div className="product-section-lg border-t border-white/[0.06] pt-8">
            <Link
              href="/articles"
              className="kodo-p inline-flex font-semibold text-kodo-blue transition hover:text-kodo-blue/88"
            >
              К списку статей
            </Link>
          </div>
        </article>
      </ProductPageFrame>
    </AppShell>
  );
}
