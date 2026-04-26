import Link from "next/link";
import { notFound } from "next/navigation";
import type { CodingTaskFormatId } from "@/data/taskFormats";
import { getCodingExercise } from "@/data/codingTaskExercises";
import { getCodingTaskOrder, getStarterTask, TASK_FORMAT_TITLES } from "@/data/taskFormats";
import { CodingTaskSessionView } from "@/components/tasks/CodingTaskSessionView";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductPageFrame } from "@/components/product/ProductPageFrame";
import { TaskSequenceNav } from "@/components/tasks/TaskSequenceNav";
import { tasksHubSurface } from "@/components/tasks/tasksHubVisual";

export function CodingTaskDetailView({
  format,
  taskId,
}: {
  format: CodingTaskFormatId;
  taskId: string;
}) {
  const task = getStarterTask(format, taskId);
  if (!task) notFound();
  const order = getCodingTaskOrder(format, taskId);

  const exercise = getCodingExercise(taskId);
  if (exercise) {
    return <CodingTaskSessionView format={format} task={task} exercise={exercise} />;
  }

  return (
    <ProductPageFrame width="wide">
      {order ? (
        <TaskSequenceNav
          formatTitle={TASK_FORMAT_TITLES[format]}
          index={order.index}
          total={order.total}
          previousHref={order.previousId ? `/tasks/${format}/${order.previousId}` : null}
          nextHref={order.nextId ? `/tasks/${format}/${order.nextId}` : null}
        />
      ) : (
        <Link href="/tasks" className="kodo-p inline-flex font-medium text-kodo-muted transition hover:text-kodo-fg/90">
          К задачам
        </Link>
      )}
      <PageHeader className="mt-8" title={task.title} description={task.description} />
      <div className={`product-section ${tasksHubSurface} px-5 py-5 sm:px-6 sm:py-6`}>
        <p className="product-body text-kodo-muted/88">
          Экран задания для этого id ещё не подключён. Переключитесь на соседнюю задачу или вернитесь к формату задач.
        </p>
      </div>
    </ProductPageFrame>
  );
}
