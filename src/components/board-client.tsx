"use client";

import type { ApplicationWithJob } from "@/lib/applications";
import { updateApplicationStatus } from "@/lib/actions";
import { STATUSES } from "@/lib/statuses";
import { Column } from "./column";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useOptimistic, useTransition } from "react";
import type { ApplicationStatus } from "@/generated/prisma/client";

type BoardClientProps = {
  applications: ApplicationWithJob[];
};

export function BoardClient({ applications }: BoardClientProps) {
  const [isPending, startTransition] = useTransition();
  const [optimisticApplications, moveApplication] = useOptimistic(
    applications,
    (current, update: { id: string; status: ApplicationStatus }) =>
      current.map((application) =>
        application.id === update.id
          ? { ...application, status: update.status }
          : application,
      ),
  );
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) {
      return;
    }

    const applicationId = active.id.toString();
    const status = over.id as ApplicationStatus;

    startTransition(async () => {
      const application = optimisticApplications.find(
        (application) => application.id === applicationId,
      );
      if (!application || application.status === status) {
        return;
      }
      moveApplication({ id: applicationId, status });
      await updateApplicationStatus(applicationId, status);
    });
  }

  const applicationsByStatus = Object.groupBy(
    optimisticApplications,
    (application) => application.status,
  );

  return (
    <DndContext id="board" sensors={sensors} onDragEnd={handleDragEnd}>
      <p className="h-5">{isPending && "saving..."}</p>
      <div className="flex gap-4 overflow-x-auto">
        {STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            applications={applicationsByStatus[status] ?? []}
          />
        ))}
      </div>
    </DndContext>
  );
}
