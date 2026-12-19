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
      <h1 className="mt-4 text-2xl font-semibold">
        {userApplication.job.title}
      </h1>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <dt className="text-gray-500">Company Name</dt>
        <dd className="text-gray-900 dark:text-gray-100">
          {userApplication.job.company.name}
        </dd>

        <dt className="text-gray-500">Location</dt>
        <dd className="text-gray-900 dark:text-gray-100">
          {userApplication.job.location ?? "-"}
        </dd>

        <dt className="text-gray-500">Status</dt>
        <dd className="text-gray-900 dark:text-gray-100">
          {STATUS_LABELS[userApplication.status]}
        </dd>

        <dt className="text-gray-500">Score</dt>
        <dd className="text-gray-900 dark:text-gray-100">
          {userApplication.matchScore === null
            ? "-"
            : `${userApplication.matchScore}%`}
        </dd>

        <dt className="text-gray-500">Applied at</dt>
        <dd className="text-gray-900 dark:text-gray-100">
          {userApplication.appliedAt?.toLocaleDateString() ?? "-"}
        </dd>
      </dl>

      <a
        className="mt-6 inline-block text-blue-600 hover:underline"
        href={userApplication.job.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Job Posting ↗
      </a>
    </main>
  );
}
