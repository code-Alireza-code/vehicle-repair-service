import { Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Plus, RefreshCw } from "lucide-react";

import type { Appointment } from "@/features/appointments/types/appointment.types";
import { AppointmentCard } from "./AppointmentCard";

type UpcomingAppointmentsProps = {
  appointments: Appointment[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function UpcomingAppointments({
  appointments,
  isLoading,
  isError,
  onRetry,
}: UpcomingAppointmentsProps) {
  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">نوبت‌های پیش رو</h2>

        <Link
          to="/customer/appointments"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          مشاهده همه
          <ArrowLeft className="size-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <div className="h-24 animate-pulse rounded-xl bg-muted" />
          <div className="h-24 animate-pulse rounded-xl bg-muted" />
        </div>
      ) : isError ? (
        <div className="rounded-xl border p-6 text-center">
          <p className="text-sm text-destructive">
            دریافت اطلاعات با مشکل مواجه شد.
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <RefreshCw className="size-4" />
            تلاش مجدد
          </button>
        </div>
      ) : appointments.length === 0 ? (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <CalendarDays className="mx-auto mb-3 size-10 text-muted-foreground" />

          <h3 className="font-semibold">نوبت پیش رویی ندارید</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            برای دریافت خدمات تعمیر، می‌توانید یک نوبت جدید ثبت کنید.
          </p>

          <Link
            to="/customer/services"
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="size-4" />
            ثبت نوبت جدید
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.slice(0, 3).map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      )}
    </section>
  );
}
