"use client";

import type { ApplicationWithJob } from "@/lib/applications";
import { STATUSES } from "@/lib/statuses";
import { Column } from "./column";

type BoardClientProps = {
  applications: ApplicationWithJob[];
};

export async function BoardClient({ applications }: BoardClientProps) {
  const applicationsByStatus = Object.groupBy(
    applications,
    (application) => application.status,
  );

  return (
    <div className="flex gap-4 overflow-x-auto">
      {STATUSES.map((status) => (
        <Column
          key={status}
          status={status}
          applications={applicationsByStatus[status] ?? []}
        />
      ))}
    </div>
  );
}
