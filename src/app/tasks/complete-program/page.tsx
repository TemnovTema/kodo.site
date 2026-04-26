import { redirect } from "next/navigation";
import { STARTER_TASKS } from "@/data/taskFormats";

export default function CompleteProgramTasksPage() {
  const firstTaskId = STARTER_TASKS["complete-program"][0]?.id ?? "complete-max";
  redirect(`/tasks/complete-program/${firstTaskId}`);
}
