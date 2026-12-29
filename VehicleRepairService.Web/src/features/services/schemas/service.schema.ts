import { z } from "zod";

export const serviceSchema = z.object({
  name: z
    .string()
    .min(1, "نام خدمت الزامی است")
    .max(150, "نام خدمت نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد"),

  description: z
    .string()
    .max(500, "توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد"),

  price: z
    .number({
      error: "وارد کردن قیمت الزامی است",
    })
    .positive("قیمت باید بیشتر از صفر باشد")
    .max(9999999999999999.99, "مبلغ واردشده بیش از حد مجاز است"),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;
