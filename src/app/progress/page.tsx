import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { ProgressPageContent } from "@/components/progress/ProgressPageContent";

export default function ProgressPage() {
  return (
    <AppShell>
      <ProductPageFrame width="wide">
        <div className="product-home">
          <PageHeader
            title="Сводка по навыкам"
            description="Спокойный срез по опорам промта, чтения кода и суждения о риске — без графиков и лишнего шума."
            className="max-w-none"
            supportClassName="lg:max-w-none lg:whitespace-nowrap"
          />
          <ProgressPageContent />
        </div>
      </ProductPageFrame>
    </AppShell>
  );
}
