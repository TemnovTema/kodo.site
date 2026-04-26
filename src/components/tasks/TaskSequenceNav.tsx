import Link from "next/link";
import { taskNavLinkActive, taskNavLinkQuiet, taskSequenceNavShell } from "@/components/tasks/tasksHubVisual";

type Props = {
  formatTitle: string;
  index: number;
  total: number;
  previousHref?: string | null;
  nextHref?: string | null;
  backHref?: string;
};

export function TaskSequenceNav({
  formatTitle,
  index,
  total,
  previousHref = null,
  nextHref = null,
  backHref = "/tasks",
}: Props) {
  return (
    <div className={taskSequenceNavShell}>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="product-meta-quiet kodo-meta font-semibold uppercase tracking-[0.12em]">{formatTitle}</p>
          <p className="kodo-meta mt-0.5 text-kodo-muted/90">
            Задача {index} из {total}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Link href={backHref} className={taskNavLinkQuiet}>
            К задачам
          </Link>
          {previousHref && (
            <Link href={previousHref} className={taskNavLinkQuiet}>
              Предыдущая
            </Link>
          )}
          {nextHref && (
            <Link href={nextHref} className={taskNavLinkActive}>
              Следующая
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
