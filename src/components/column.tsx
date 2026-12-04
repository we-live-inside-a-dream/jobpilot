import type { ApplicationStatus } from "@/generated/prisma/client";
import type { ApplicationWithJob } from "@/lib/applications";
import { STATUS_LABELS } from "@/lib/statuses";
import { ApplicationCard } from "./application-card";
import { useDroppable } from "@dnd-kit/core";

type ColumnProps = {
  status: ApplicationStatus;
  applications: ApplicationWithJob[];
};

export function Column({ status, applications }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      className={`flex min-h-40 w-72 shrink-0 flex-col gap-3 rounded-lg p-2 ${isOver ? "bg-gray-100 dark:bg-gray-800" : ""}`}
    >
      <h2>
        {STATUS_LABELS[status]} ({applications.length})
      </h2>
      {applications.length === 0 ? (
        <p>No applications yet</p>
      ) : (
        applications.map((application) => (
          <ApplicationCard key={application.id} application={application} />
        ))
      )}
    </section>
  );
}
