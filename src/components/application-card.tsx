import type { ApplicationWithJob } from "@/lib/applications";

type ApplicationCardProps = {
  application: ApplicationWithJob;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <div className="text-sm text-gray-500">
      <h3>{application.job.title}</h3>
      <div>{application.job.company.name}</div>
      <div>{application.job.location ?? "No location provided"}</div>
      <div>
        {application.matchScore ?? "-"}
        {application.matchScore ? "%" : ""}
      </div>
      <div>
        {application.appliedAt ? "date applied:" : ""}{" "}
        {application.appliedAt?.toDateString()}
      </div>
    </div>
  );
}
