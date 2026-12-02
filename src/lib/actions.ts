"use server";

import { refresh } from "next/cache";
import type { ApplicationStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { STATUSES } from "@/lib/statuses";

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
) {
  const user = await requireUser();

  if (!STATUSES.includes(status)) {
    throw new Error("unknown status");
  }

  const result = await db.application.updateMany({
    where: { id: applicationId, userId: user.id },
    data: { status },
  });
  if (result.count === 0) {
    throw new Error("No Application found");
  }
  refresh();
}
