import { z } from "zod";

export const newApplicationSchema = z.object({
  title: z.string().trim().min(1, "Job title is required"),
  companyName: z.string().trim().min(1, "Company name is required"),
  url: z.url("Enter a valid URL, e.g. https://…"),
  location: z.string().trim().optional(),
});

export type NewApplicationInput = z.infer<typeof newApplicationSchema>;
