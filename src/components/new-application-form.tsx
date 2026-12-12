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
          className="rounded-md border px-3 py-2 font-normal"
        />
        {state.errors?.location && (
          <span className="text-red-600">{state.errors.location[0]}</span>
        )}
      </label>

      <button
        className="mt-2 w-full rounded-md border px-2 py-1 text-sm disabled:opacity-50"
        type="submit"
        disabled={isPending}
      >
        {isPending ? "Adding..." : "Submit"}
      </button>
      <div>
        {state.message && <p className="text-red-600">{state.message}</p>}
      </div>
      <div>{state.success && <p className="text-green-600">Added</p>}</div>
    </form>
  );
}
