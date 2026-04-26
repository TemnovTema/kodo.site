import { redirect } from "next/navigation";
import { STARTER_TASKS } from "@/data/taskFormats";

export default function FixCodeTasksPage() {
  const firstTaskId = STARTER_TASKS["fix-code"][0]?.id ?? "fix-parity";
  redirect(`/tasks/fix-code/${firstTaskId}`);
}
