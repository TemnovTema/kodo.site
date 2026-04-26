import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { getScenarioById, scenarios } from "@/data/scenarios";

const ScenarioPlayerView = dynamic(
  () => import("@/components/scenario/ScenarioPlayerView").then((m) => ({ default: m.ScenarioPlayerView })),
  {
    loading: () => (
      <div className="product-canvas min-h-[50vh] min-w-0 animate-pulse border-b border-white/[0.06] bg-kodo-bg/80" aria-hidden />
    ),
  },
);

export function generateStaticParams() {
  return scenarios.map((s) => ({ id: s.id }));
}

export default async function ScenarioPlayerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const scenario = getScenarioById(id);
  if (!scenario) notFound();

  return (
    <AppShell>
      <ScenarioPlayerView scenario={scenario} />
    </AppShell>
  );
}
