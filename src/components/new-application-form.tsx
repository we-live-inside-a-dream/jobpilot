"use client";

import { useActionState } from "react";
import { createApplication, type CreateApplicationState } from "@/lib/actions";

const initialState: CreateApplicationState = {};

export function NewApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    createApplication,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1 text-sm font-medium">
        Job Title
        <input
          name="title"
          defaultValue={state.fields?.title}
          className="rounded-md border px-3 py-2 font-normal"
        />
        {state.errors?.title && (
          <span className="text-red-600">{state.errors.title[0]}</span>
        )}
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Company Name
        <input
          name="companyName"
          defaultValue={state.fields?.companyName}
          className="rounded-md border px-3 py-2 font-normal"
        />
        {state.errors?.companyName && (
          <span className="text-red-600">{state.errors.companyName[0]}</span>
        )}
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Link to website
        <input
          name="url"
          defaultValue={state.fields?.url}
          type="url"
          className="rounded-md border px-3 py-2 font-normal"
        />
        {state.errors?.url && (
          <span className="text-red-600">{state.errors.url[0]}</span>
        )}
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Location (optional)
        <input
          name="location"
          defaultValue={state.fields?.location}
          className="rounded-md border px-3 py-2 font-normal"
        />
        {state.errors?.location && (
          <span className="text-red-600">{state.errors.location[0]}</span>
        )}
      </label>

      <div className="flex items-center gap-3 sm:col-span-2">
        <button
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Adding..." : "Add application"}
        </button>
        {state.message && <p className="text-red-600">{state.message}</p>}
        {state.success && <p className="text-green-600">Added</p>}
      </div>
    </form>
  );
}
