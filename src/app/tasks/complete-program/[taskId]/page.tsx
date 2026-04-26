import { AppShell } from "@/components/layout/AppShell";
import { CodingTaskDetailView } from "@/components/tasks/CodingTaskDetailView";
import { STARTER_TASKS } from "@/data/taskFormats";

export function generateStaticParams() {
  return STARTER_TASKS["complete-program"].map((t) => ({ taskId: t.id }));
}

type Props = { params: Promise<{ taskId: string }> };

export default async function CompleteProgramTaskDetailPage({ params }: Props) {
  const { taskId } = await params;
  return (
    <AppShell>
      <CodingTaskDetailView format="complete-program" taskId={taskId} />
    </AppShell>
  );
}
