import { getApplicationsForUser } from "@/lib/applications";
import { requireUser } from "@/lib/session";

import { BoardClient } from "./board-client";

export async function Board() {
  const user = await requireUser();
  const applications = await getApplicationsForUser(user.id);

  return <BoardClient applications={applications} />;
}
