"use client";

import { useActionState } from "react";
import { createApplication, type CreateApplicationState } from "@/lib/actions";
import { Field } from "./field";

const initialState: CreateApplicationState = {};

export function NewApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    createApplication,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <Field
        label="Job Title"
        name="title"
        type="text"
        error={state.errors?.title?.[0]}
        defaultValue={state.fields?.title ?? ""}
      />

      <Field
        label="Company Name"
        name="companyName"
        type="text"
        error={state.errors?.companyName?.[0]}
        defaultValue={state.fields?.companyName ?? ""}
      />

      <Field
        label="Link to website"
        name="url"
        type="url"
        error={state.errors?.url?.[0]}
        defaultValue={state.fields?.url ?? ""}
      />

      <Field
        label="Location (optional)"
        name="location"
        type="text"
        error={state.errors?.location?.[0]}
        defaultValue={state.fields?.location ?? ""}
      />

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
