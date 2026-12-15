import { Field } from "@/components/field";
import { getApplicationForUser } from "@/lib/applications";
import { requireUser } from "@/lib/session";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ApplicationPage({
  params,
}: PageProps<"/dashboard/applications/[id]">) {
  const { id } = await params;
  const user = await requireUser();
  const userApplication = await getApplicationForUser(user.id, id);

  if (!userApplication) {
    return notFound();
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/dashboard" className="text-sm text-gray-500 hover:underline">
        ← Back to board
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">
        {userApplication.job.title}
      </h1>
      <div className="text-gray-500">{userApplication.job.company.name}</div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <div className="text-gray-500">{userApplication.job.location}</div>
        <div className="text-gray-500">{userApplication.status}</div>
        <div className="text-gray-500">{userApplication.matchScore}</div>
        <div className="text-gray-500">
          {userApplication.appliedAt?.getDate()}
        </div>
      </div>
      <a
        className="text-blue-600 hover:underline"
        href="userApplication.job.company.website"
        target="_blank"
        rel="noopener noreferrer"
      >
        View posting ↗
      </a>
    </main>
  );
}
