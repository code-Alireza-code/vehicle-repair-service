import { z } from "zod";

export const createAppointmentSchema = z.object({
  vehicleId: z.number().int().positive("لطفاً خودرو را انتخاب کنید."),
  serviceId: z.number().int().positive("لطفاً خدمت موردنظر را انتخاب کنید."),
  appointmentDateTime: z.string().min(1, "لطفاً تاریخ و ساعت را انتخاب کنید."),
  notes: z.string().max(500, "توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد."),
});

export type CreateAppointmentFormValues = z.infer<
  typeof createAppointmentSchema
>;
