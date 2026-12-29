import { z } from "zod";

export const registerSchema = z
  .object({
    username: z.string().trim().min(1, "نام کاربری الزامی است."),

    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

    confirmPassword: z.string().min(1, "تکرار رمز عبور الزامی است."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور مطابقت ندارند.",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
