import dynamic from "next/dynamic";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { getScenarioById, scenarios } from "@/data/scenarios";

function ReviewFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-6 py-16">
      <p className="kodo-p text-center text-kodo-muted">Загрузка разбора…</p>
    </div>
  );
}

const ReviewOutcomeView = dynamic(
  () => import("@/components/review/ReviewOutcomeView").then((m) => ({ default: m.ReviewOutcomeView })),
  {
    loading: () => <ReviewFallback />,
  },
);

export function generateStaticParams() {
  return scenarios.map((s) => ({ id: s.id }));
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const scenario = getScenarioById(id);
  if (!scenario) notFound();

  return (
    <AppShell>
      <Suspense fallback={<ReviewFallback />}>
        <ReviewOutcomeView scenario={scenario} />
      </Suspense>
    </AppShell>
  );
}
