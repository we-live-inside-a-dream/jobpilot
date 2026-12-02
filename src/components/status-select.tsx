"use client";
import type { ApplicationStatus } from "@/generated/prisma/client";
import { useTransition } from "react";
import { updateApplicationStatus } from "@/lib/actions";
import { STATUSES, STATUS_LABELS } from "@/lib/statuses";

type StatusSelectProp = {
  applicationId: string;
  status: ApplicationStatus;
};

export function StatusSelect({ applicationId, status }: StatusSelectProp) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      className="mt-2 w-full rounded-md border px-2 py-1 text-sm disabled:opacity-50"
      defaultValue={status}
      disabled={isPending}
      onChange={(event) => {
        const newStatus = event.target.value as ApplicationStatus;
        startTransition(async () => {
          await updateApplicationStatus(applicationId, newStatus);
        });
      }}
    >
      {STATUSES.map((item) => (
        <option key={item} value={item}>
          {STATUS_LABELS[item]}
        </option>
      ))}
    </select>
  );
}
