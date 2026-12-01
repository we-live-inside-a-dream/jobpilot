import type { ApplicationStatus } from "@/generated/prisma/client";

export const STATUSES: readonly ApplicationStatus[] = [
  "DISCOVERED",
  "APPLIED",
  "INTERVIEWING",
  "OFFER",
  "REJECTED",
];
export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  DISCOVERED: "Discovered",
  APPLIED: "Applied",
  INTERVIEWING: "Interviewing",
  OFFER: "Offer",
  REJECTED: "Rejected",
};
