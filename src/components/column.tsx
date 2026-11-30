// src/components/board/column.tsx
import type { ApplicationStatus } from "@/generated/prisma/client";
import type { ApplicationWithJob } from "@/lib/applications";
import { STATUS_LABELS } from "@/lib/statuses";
import { ApplicationCard } from "./application-card";

type ColumnProps = {
  status: ApplicationStatus;
  applications: ApplicationWithJob[];
};

export function Column({ status, applications }: ColumnProps) {
  return (
    <section>
      <h2 className="flex flex-col gap-3">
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
