import { CalendarDays, CarFront, Clock, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import type {
  Appointment,
  AppointmentStatus,
} from "../types/appointment.types";

type CustomerAppointmentCardProps = {
  appointment: Appointment;
  onCancel: (appointment: Appointment) => void;
};

const statusConfig: Record<
  AppointmentStatus,
  {
    label: string;
    variant: "default" | "secondary" | "outline" | "destructive";
  }
> = {
  Pending: {
    label: "در انتظار تأیید",
    variant: "outline",
  },
  Confirmed: {
    label: "تأیید شده",
    variant: "default",
  },
  Completed: {
    label: "تکمیل شده",
    variant: "secondary",
  },
  Cancelled: {
    label: "لغو شده",
    variant: "destructive",
  },
};

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
});

const timeFormatter = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
});

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function CustomerAppointmentCard({
  appointment,
  onCancel,
}: CustomerAppointmentCardProps) {
  const status = statusConfig[appointment.status];

  const appointmentDate = new Date(appointment.appointmentDateTime);

  const canCancel =
    appointment.status === "Pending" || appointment.status === "Confirmed";

  return (
    <article className="rounded-xl border bg-card p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{appointment.serviceName}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            شماره نوبت: {appointment.id}
          </p>
        </div>

        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <CarFront className="size-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">خودرو</p>
            <p className="font-medium">
              {appointment.vehicleModelName}، {appointment.vehicleYear}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CalendarDays className="size-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">تاریخ</p>
            <p className="font-medium">
              {dateFormatter.format(appointmentDate)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock className="size-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">ساعت</p>
            <p className="font-medium">
              {timeFormatter.format(appointmentDate)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Wrench className="size-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-sm text-muted-foreground">هزینه</p>
            <p className="font-medium">
              {priceFormatter.format(appointment.price)} تومان
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t pt-4">
        <div
          dir="ltr"
          className="flex items-center justify-start gap-2 text-sm font-medium"
        >
          <span>{appointment.licensePlateFirstPart}</span>
          <span>{appointment.licensePlateLetter}</span>
          <span>{appointment.licensePlateSecondPart}</span>
          <span className="border-l pl-2">
            {appointment.licensePlateRegionCode}
          </span>
        </div>

        {canCancel && (
          <div className="mt-4 flex justify-end">
            <Button
              variant="outline"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onCancel(appointment)}
            >
              لغو نوبت
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}
