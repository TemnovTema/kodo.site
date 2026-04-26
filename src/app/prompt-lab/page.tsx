import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/AppShell";
import { RouteLoading } from "@/components/product/RouteLoading";

const PromptLabView = dynamic(
  () => import("@/components/prompt-lab/PromptLabView").then((m) => ({ default: m.PromptLabView })),
  {
    loading: () => (
      <div className="product-canvas min-h-[min(70vh,36rem)] min-w-0">
        <div className="product-page mx-auto w-full max-w-[1240px] px-5 py-6 sm:px-8">
          <RouteLoading className="min-h-[28rem]" />
        </div>
      </div>
    ),
  },
);

export default function PromptLabPage() {
  return (
    <AppShell>
      <PromptLabView />
    </AppShell>
  );
}
