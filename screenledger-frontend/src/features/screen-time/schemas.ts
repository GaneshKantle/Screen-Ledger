import { z } from "zod";

export const screenTimeEntryFormSchema = z
  .object({
    date: z.string().min(1, "Date is required"),
    deviceId: z.string().min(1, "Device is required"),
    hours: z.number().min(0, "Hours cannot be negative").max(23, "Hours must be 23 or less"),
    minutes: z
      .number()
      .min(0, "Minutes cannot be negative")
      .max(59, "Minutes must be 59 or less"),
  })
  .refine((value) => value.hours + value.minutes > 0, {
    message: "Screen time must be greater than zero",
    path: ["minutes"],
  });

export type ScreenTimeEntryFormValues = z.infer<typeof screenTimeEntryFormSchema>;

