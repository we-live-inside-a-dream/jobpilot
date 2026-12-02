import { getApplicationsForUser } from "@/lib/applications";
import { requireUser } from "@/lib/session";

import { BoardClient } from "./board-client";

export async function Board() {
  const user = await requireUser();
  const applications = await getApplicationsForUser(user.id);

  return (
    <div className="flex gap-4 overflow-x-auto">
      <BoardClient applications={applications} />
    </div>
  );
}
