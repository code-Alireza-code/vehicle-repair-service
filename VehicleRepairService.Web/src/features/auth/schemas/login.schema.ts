import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, "نام کاربری الزامی است.")
    .regex(
      /^[A-Za-z0-9_.-]+$/,
      "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و کاراکترهای _ - . باشد.",
    ),

  password: z.string().min(1, "رمز عبور الزامی است."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
