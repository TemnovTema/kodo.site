import { redirect } from "next/navigation";
import { STARTER_TASKS } from "@/data/taskFormats";

export default function ImplementProgramTasksPage() {
  const firstTaskId = STARTER_TASKS["implement-program"][0]?.id ?? "impl-palindrome";
  redirect(`/tasks/implement-program/${firstTaskId}`);
}
