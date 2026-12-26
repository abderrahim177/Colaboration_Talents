
import { z } from "zod";

export const freelancerSchema = z.object({
  title: z.string().trim().min(3, "Title must contain at least 3 characters").max(255),

  location: z.string().optional(),

  bio: z.string().max(500, "Bio must not exceed 500 characters"),

  experience: z.string().min(1, "Please select experience level"),

  hourlyRate: z.string()
    .min(1, "Hourly rate is required")
    .refine((value) => Number.isFinite(Number(value)) && Number(value) >= 0, {
      message: "Enter a valid hourly rate",
    }),

  portfolio: z.string().refine(
    (value) => value === "" || z.url().safeParse(value).success,
    "Enter a valid portfolio URL"
  ),

  availability: z.enum(["available", "busy", "part-time"], {
    error: "Please select availability",
  }),

  category: z.string().min(1, "Please select a category"),

  skills: z.array(z.string()).min(1, "Add at least one skill"),

  services: z.array(z.string()).min(1, "Add at least one service"),
});
