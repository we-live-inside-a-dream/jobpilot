"use server";

import { refresh } from "next/cache";
import type { ApplicationStatus } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { STATUSES } from "@/lib/statuses";
import { Prisma } from "@/generated/prisma/client";
import { z } from "zod";
import { newApplicationSchema, type NewApplicationInput } from "@/lib/schemas";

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

export type CreateApplicationState = {
  errors?: Partial<Record<keyof NewApplicationInput, string[]>>;
  message?: string;
  success?: boolean;
};

export async function createApplication(
  prevState: CreateApplicationState,
  formData: FormData,
): Promise<CreateApplicationState> {
  const user = await requireUser();

  const result = newApplicationSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }
  const { title, companyName, url, location } = result.data;

  try {
    await db.$transaction(async (tx) => {
      const existingCompany = await tx.company.findFirst({
        where: { name: companyName },
      });
      const company =
        existingCompany ??
        (await tx.company.create({
          data: { name: companyName },
        }));
      const job = await tx.job.upsert({
        where: { url },
        update: {
          title,
          location: location || null,
          company: { connect: { id: company.id } },
        },
        create: {
          url,
          location: location || null,
          title,
          description: "",
          company: { connect: { id: company.id } },
        },
      });

      await tx.application.create({
        data: {
          user: { connect: { id: user.id } },
          job: { connect: { id: job.id } },
        },
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { message: "You are already tracking this job" };
    }
    throw error;
  }

  refresh();
  return { success: true };
}
