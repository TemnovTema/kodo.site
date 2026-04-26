import type { CodingTaskFormatId } from "@/data/taskFormats";
import { STARTER_TASKS } from "@/data/taskFormats";
import { CodingTaskResourceCard } from "@/components/tasks/CodingTaskResourceCard";

const listBasePath: Record<CodingTaskFormatId, string> = {
  "fix-code": "/tasks/fix-code",
  "complete-program": "/tasks/complete-program",
  "implement-program": "/tasks/implement-program",
};

export function CodingFormatListView({ format }: { format: CodingTaskFormatId }) {
  const tasks = STARTER_TASKS[format];
  const base = listBasePath[format];

  return (
    <div className="product-section grid gap-4 sm:gap-5 lg:grid-cols-2">
      {tasks.map((task) => (
        <CodingTaskResourceCard
          key={task.id}
          href={`${base}/${task.id}`}
          title={task.title}
          description={task.description}
          tags={task.tags}
          topicLine={task.topicLine}
          timeMinutes={task.timeMinutes}
          difficulty={task.difficulty}
        />
      ))}
    </div>
  );
}
