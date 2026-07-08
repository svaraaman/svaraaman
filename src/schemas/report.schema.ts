import { z } from "zod";

export const createReportSchema = z.object({
  category: z.enum([
    "CYBERBULLYING",
    "SEXUAL_HARASSMENT",
    "OTHER",
  ]),

  platform: z.enum([
    "INSTAGRAM",
    "WHATSAPP",
    "TELEGRAM",
    "TIKTOK",
    "FACEBOOK",
    "X",
    "DISCORD",
    "OTHER",
  ]),

  description: z
    .string()
    .trim()
    .min(20, "Deskripsi minimal 20 karakter")
    .max(5000),
});

export type CreateReportInput = z.infer<
  typeof createReportSchema
>;