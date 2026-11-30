import type { ApplicationWithJob } from "@/lib/applications";

type ApplicationCardProps = {
  application: ApplicationWithJob;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return <div className="text-sm text-gray-500">{application.job.title}</div>;
}
