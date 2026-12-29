import { CalendarDays } from "lucide-react";

import type {
  Appointment,
  AppointmentStatus,
} from "@/features/appointments/types/appointment.types";

const statusStyles: Record<AppointmentStatus, string> = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-blue-100 text-blue-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const statusLabels: Record<AppointmentStatus, string> = {
  Pending: "در انتظار تأیید",
  Confirmed: "تأیید شده",
  Completed: "تکمیل شده",
  Cancelled: "لغو شده",
};

function formatAppointmentDate(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

type AppointmentCardProps = {
  appointment: Appointment;
};

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold">{appointment.serviceName}</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {appointment.vehicleModelName} - {appointment.vehicleYear}
          </p>
        </div>

        <span
          className={`w-fit rounded-md px-2.5 py-1 text-xs font-medium ${statusStyles[appointment.status]}`}
        >
          {statusLabels[appointment.status]}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <CalendarDays className="size-4" />
          {formatAppointmentDate(appointment.appointmentDateTime)}
        </span>

        <span>
          پلاک: {appointment.licensePlateFirstPart}{" "}
          {appointment.licensePlateLetter} {appointment.licensePlateSecondPart}{" "}
          {appointment.licensePlateRegionCode}
        </span>
      </div>
    </div>
  );
}
