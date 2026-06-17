import { z } from "zod";

export const deviceFormSchema = z.object({
  deviceName: z
    .string()
    .trim()
    .min(1, "Device name is required")
    .max(150, "Device name must be at most 150 characters"),
  deviceType: z.enum(["MOBILE", "LAPTOP", "TABLET", "DESKTOP", "OTHER"], {
    message: "Device type is required",
  }),
});

export type DeviceFormValues = z.infer<typeof deviceFormSchema>;

