import { z } from "zod";

export const vehicleModelSchema = z.object({
  name: z
    .string()
    .min(1, "نام مدل خودرو الزامی است")
    .max(100, "نام مدل نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),
});

export type VehicleModelFormValues = z.infer<typeof vehicleModelSchema>;
