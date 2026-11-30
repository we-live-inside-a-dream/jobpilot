import { getApplicationsForUser } from "@/lib/applications";
import type { ApplicationWithJob } from "@/lib/applications";
import { requireUser } from "@/lib/session";
import { STATUSES } from "@/lib/statuses";
import { Column } from "./column";

export async function Board() {
  const user = await requireUser();
  const applications = await getApplicationsForUser(user.id);
  const applicationsByStatus = Object.groupBy(
    applications,
    (application) => application.status,
  );

  console.log("this is board data", applicationsByStatus);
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
