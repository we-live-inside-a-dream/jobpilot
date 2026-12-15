import type { ApplicationWithJob } from "@/lib/applications";
import { StatusSelect } from "./status-select";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";

type ApplicationCardProps = {
  application: ApplicationWithJob;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: application.id });

  const style = { transform: CSS.Translate.toString(transform) };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab rounded-lg border p-3 text-sm text-gray-500 ${isDragging ? "relative z-10 opacity-75 shadow-lg" : ""}`}
    >
      <Link href={`/dashboard/applications/${application.id}`}>
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          {application.job.title}
        </h3>
      </Link>
      <div>{application.job.company.name}</div>
      <div>{application.job.location ?? "No location provided"}</div>
      <div>
        {application.matchScore === null ? "-" : `${application.matchScore}%`}
      </div>
      {application.appliedAt && (
        <div>Applied at: {application.appliedAt.toDateString()}</div>
      )}
      <StatusSelect
        applicationId={application.id}
        status={application.status}
      />
    </div>
  );
}
