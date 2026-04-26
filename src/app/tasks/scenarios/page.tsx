import { redirect } from "next/navigation";
import { PROMPT_WORK_SCENARIO_IDS } from "@/data/taskFormats";

export default function PromptWorkTasksPage() {
  const firstScenarioId = PROMPT_WORK_SCENARIO_IDS[0] ?? "ai-landing-page";
  redirect(`/scenarios/${firstScenarioId}`);
}
