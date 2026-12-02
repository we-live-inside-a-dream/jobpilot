import type { ApplicationWithJob } from "@/lib/applications";
import { StatusSelect } from "./status-select";

type ApplicationCardProps = {
  application: ApplicationWithJob;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <div className="rounded-lg border p-3 text-sm text-gray-500">
      <h3 className="font-medium text-gray-900 dark:text-gray-100">
        {application.job.title}
      </h3>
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
