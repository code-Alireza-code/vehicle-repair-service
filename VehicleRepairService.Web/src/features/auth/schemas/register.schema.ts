import { z } from "zod";

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(1, "نام کاربری الزامی است.")
      .regex(
        /^[A-Za-z0-9_.-]+$/,
        "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و کاراکترهای _ - . باشد.",
      ),

    password: z
      .string()
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد.")
      .regex(
        /^[\x00-\x7F]*$/,
        "رمز عبور فقط می‌تواند شامل کاراکترهای انگلیسی و  _!-.$ باشد.",
      ),

    confirmPassword: z.string().min(1, "تکرار رمز عبور الزامی است."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور مطابقت ندارند.",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
