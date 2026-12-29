import { CalendarDays, CarFront, Clock, Wrench } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import type { Vehicle } from "@/features/vehicles/types/vehicle.types";
import type { Service } from "@/features/services/types/service.types";

type AppointmentReviewStepProps = {
  vehicle: Vehicle;
  service: Service;
  appointmentDateTime: string;
  notes: string;
  onNotesChange: (notes: string) => void;
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "full",
});

const timeFormatter = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
});

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function AppointmentReviewStep({
  vehicle,
  service,
  appointmentDateTime,
  notes,
  onNotesChange,
}: AppointmentReviewStepProps) {
  const date = new Date(appointmentDateTime);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border bg-card p-5">
        <h3 className="mb-4 font-semibold">خلاصه نوبت</h3>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CarFront className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">خودرو</p>
              <p className="mt-1 font-medium">
                {vehicle.vehicleModelName} - {vehicle.year}
              </p>
              <p dir="ltr" className="mt-1 text-sm tracking-wider">
                {vehicle.licensePlateFirstPart} {vehicle.licensePlateLetter}{" "}
                {vehicle.licensePlateSecondPart}{" "}
                {vehicle.licensePlateRegionCode}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Wrench className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">خدمت انتخاب‌شده</p>
              <p className="mt-1 font-medium">{service.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">تاریخ مراجعه</p>
              <p className="mt-1 font-medium">{dateFormatter.format(date)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">ساعت مراجعه</p>
              <p className="mt-1 font-medium">{timeFormatter.format(date)}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <span className="text-sm text-muted-foreground">هزینه خدمت</span>
          <span className="text-lg font-bold text-primary">
            {priceFormatter.format(service.price)} تومان
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="appointmentNotes" className="text-sm font-medium">
          توضیحات اضافی (اختیاری)
        </label>

        <Textarea
          id="appointmentNotes"
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          maxLength={500}
          placeholder="اگر توضیحی درباره مشکل خودرو دارید، اینجا بنویسید..."
          rows={4}
        />

        <p className="text-left text-xs text-muted-foreground" dir="ltr">
          {notes.length}/500
        </p>
      </div>
    </div>
  );
}
