import { Field } from "@/components/field";
import { getApplicationForUser } from "@/lib/applications";
import { requireUser } from "@/lib/session";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STATUS_LABELS } from "@/lib/statuses";

export default async function ApplicationPage({
  params,
}: PageProps<"/dashboard/applications/[id]">) {
  const { id } = await params;
  const user = await requireUser();
  const userApplication = await getApplicationForUser(user.id, id);

  if (!userApplication) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/dashboard" className="text-sm text-gray-500 hover:underline">
        ← Back to board
      </Link>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <label className="text-gray-500">Title</label>
        <h1 className="text-2xl font-semibold">{userApplication.job.title}</h1>
        <label className="text-gray-500">Company Name</label>
        <div className="text-gray-900 dark:text-gray-100">
          {userApplication.job.company.name}
        </div>
        <label className="text-gray-500">Location</label>
        <div className="text-gray-900 dark:text-gray-100">
          {userApplication.job.location}
        </div>
        <label className="text-gray-500">Status</label>
        <div className="text-gray-900 dark:text-gray-100">
          {STATUS_LABELS[userApplication.status]}
        </div>
        <label className="text-gray-500">Score</label>
        <div className="text-gray-900 dark:text-gray-100">
          {userApplication.matchScore === null
            ? "-"
            : `${userApplication.matchScore}%`}
        </div>
        <label className="text-gray-500">Applied at</label>
        <div className="text-gray-900 dark:text-gray-100">
          {userApplication.appliedAt?.toLocaleDateString() === undefined
            ? "_"
            : userApplication.appliedAt?.toLocaleDateString()}
        </div>

        <a
          className="text-blue-600 hover:underline"
          href={userApplication.job.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View posting ↗
        </a>
      </div>
    </main>
  );
}
