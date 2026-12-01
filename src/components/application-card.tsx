import type { ApplicationWithJob } from "@/lib/applications";

type ApplicationCardProps = {
  application: ApplicationWithJob;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <div className="text-sm text-gray-500">
      {application.job.company.name}
      {application.job.location ?? "No location provided"}
      {application.matchScore ?? "-"}
      date applied: {application.appliedAt?.toDateString()}
    </div>
  );
}
