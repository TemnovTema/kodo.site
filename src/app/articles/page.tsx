import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { RouteLoading } from "@/components/product/RouteLoading";

const ArticlesIndexClient = dynamic(
  () => import("@/components/articles/ArticlesIndexClient").then((m) => ({ default: m.ArticlesIndexClient })),
  { loading: () => <RouteLoading className="min-h-[26rem] lg:min-h-[28rem]" /> },
);

export default function ArticlesIndexPage() {
  return (
    <AppShell>
      <ProductPageFrame width="wide">
        <div className="product-home">
          <PageHeader
            title="Статьи"
            description="Промты, вайбкодинг, безопасность и ревью ИИ-кода — коротко и по делу."
            className="max-w-none"
            supportClassName=""
          />

          <ArticlesIndexClient />
        </div>
      </ProductPageFrame>
    </AppShell>
  );
}
