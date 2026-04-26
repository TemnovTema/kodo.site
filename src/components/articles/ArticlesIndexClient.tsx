"use client";

import { useMemo, useState } from "react";
import type { ArticleCategory } from "@/data/articlesV2";
import { articles } from "@/data/articlesV2";
import { CategoryChip } from "@/components/product/chips";
import { ArticlePreviewCard } from "@/components/dashboard/ArticlePreviewCard";

const FILTERS: { id: ArticleCategory | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "prompts", label: "Промтинг" },
  { id: "vibecoding", label: "Вайбкодинг" },
  { id: "code", label: "Чтение кода" },
  { id: "security", label: "Безопасность" },
];

export function ArticlesIndexClient() {
  const [cat, setCat] = useState<ArticleCategory | "all">("all");

  const filtered = useMemo(() => {
    if (cat === "all") return articles;
    return articles.filter((a) => a.category === cat);
  }, [cat]);

  return (
    <>
      <div className="product-section flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <CategoryChip key={f.id} active={cat === f.id} onClick={() => setCat(f.id)}>
            {f.label}
          </CategoryChip>
        ))}
      </div>

      <div className="product-section grid gap-6 sm:gap-7 lg:grid-cols-2">
        {filtered.map((a) => (
          <ArticlePreviewCard key={a.slug} article={a} href={`/articles/${a.slug}`} variant="editorial" />
        ))}
        {filtered.length === 0 && (
          <p className="kodo-p product-body lg:col-span-2">В этой рубрике пока нет материалов.</p>
        )}
      </div>
    </>
  );
}
