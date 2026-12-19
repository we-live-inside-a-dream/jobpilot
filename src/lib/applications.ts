import "server-only";
import { db } from "@/lib/db";

export async function getApplicationsForUser(userId: string) {
  const records = await db.application.findMany({
    where: { userId },
    include: { job: { include: { company: true } }, resume: true },
    orderBy: { updatedAt: "desc" },
  });

  return records;
}

export async function getApplicationForUser(
  userId: string,
  applicationId: string,
) {
  const record = await db.application.findFirst({
    where: {
      userId,
      id: applicationId,
    },
    include: { job: { include: { company: true } }, resume: true },
  });

  return record;
}

// exporting Type
export type ApplicationWithJob = Awaited<
  ReturnType<typeof getApplicationsForUser>
>[number];
