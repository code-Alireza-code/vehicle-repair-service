import { z } from "zod";

export const vehicleSchema = z.object({
  vehicleModelId: z.number().int().positive("مدل خودرو را انتخاب کنید."),
  year: z
    .number()
    .int("سال ساخت باید عدد صحیح باشد.")
    .positive("سال ساخت معتبر نیست."),
  licensePlateFirstPart: z
    .string()
    .regex(/^[0-9]{2}$/, "این قسمت باید شامل ۲ رقم انگلیسی باشد."),
  // accepts only one Arabic Unicode character
  licensePlateLetter: z
    .string()
    .regex(/^[\u0600-\u06FF]$/, "یک حرف فارسی وارد کنید."),
  licensePlateSecondPart: z
    .string()
    .regex(/^[0-9]{3}$/, "این قسمت باید شامل ۳ رقم انگلیسی باشد."),
  licensePlateRegionCode: z
    .string()
    .regex(/^[0-9]{2}$/, "کد منطقه باید شامل ۲ رقم انگلیسی باشد."),
});

export type VehicleFormValues = z.infer<typeof vehicleSchema>;
