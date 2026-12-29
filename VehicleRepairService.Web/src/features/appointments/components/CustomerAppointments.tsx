import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { useAppointments } from "../hooks/useAppointments";
import type { Appointment } from "../types/appointment.types";
import { CustomerAppointmentCard } from "./CustomerAppointmentCard";
import { CancelAppointmentDialog } from "./CancelAppointmentDialog";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

type AppointmentTab = "upcoming" | "history";

export default function CustomerAppointments() {
  const {
    data: appointments = [],
    isLoading,
    isError,
    refetch,
  } = useAppointments();

  const [activeTab, setActiveTab] = useState<AppointmentTab>("upcoming");
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  const upcomingAppointments = useMemo(
    () =>
      appointments
        .filter(
          (appointment) =>
            appointment.status === "Pending" ||
            appointment.status === "Confirmed",
        )
        .sort(
          (a, b) =>
            new Date(a.appointmentDateTime).getTime() -
            new Date(b.appointmentDateTime).getTime(),
        ),
    [appointments],
  );

  const historyAppointments = useMemo(
    () =>
      appointments
        .filter(
          (appointment) =>
            appointment.status === "Completed" ||
            appointment.status === "Cancelled",
        )
        .sort(
          (a, b) =>
            new Date(b.appointmentDateTime).getTime() -
            new Date(a.appointmentDateTime).getTime(),
        ),
    [appointments],
  );

  const visibleAppointments =
    activeTab === "upcoming" ? upcomingAppointments : historyAppointments;

  return (
    <>
      <PageHeader
        title="نوبت‌های من"
        description="نوبت‌های آینده و سوابق نوبت‌های خود را مشاهده کنید."
        action={
          <Button
            render={<Link to="/customer/appointments/new" />}
            nativeButton={false}
          >
            <Plus className="size-4" />
            ثبت نوبت جدید
          </Button>
        }
      />

      <div className="mb-6 flex gap-2">
        <Button
          variant={activeTab === "upcoming" ? "default" : "outline"}
          onClick={() => setActiveTab("upcoming")}
        >
          نوبت‌های آینده ({upcomingAppointments.length})
        </Button>

        <Button
          variant={activeTab === "history" ? "default" : "outline"}
          onClick={() => setActiveTab("history")}
        >
          سوابق ({historyAppointments.length})
        </Button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-muted-foreground">
          در حال دریافت نوبت‌ها...
        </div>
      ) : isError ? (
        <div className="space-y-3 py-12 text-center">
          <p className="text-sm text-destructive">
            دریافت نوبت‌ها با خطا مواجه شد.
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            تلاش مجدد
          </Button>
        </div>
      ) : visibleAppointments.length === 0 ? (
        <div className="rounded-xl border bg-card px-4 py-12 text-center">
          <p className="font-medium">
            {activeTab === "upcoming"
              ? "نوبت آینده‌ای ندارید."
              : "هنوز سابقه‌ای از نوبت‌های شما ثبت نشده است."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {visibleAppointments.map((appointment) => (
            <CustomerAppointmentCard
              key={appointment.id}
              appointment={appointment}
              onCancel={setSelectedAppointment}
            />
          ))}
        </div>
      )}

      <CancelAppointmentDialog
        appointment={selectedAppointment}
        open={selectedAppointment !== null}
        onClose={() => setSelectedAppointment(null)}
      />
    </>
  );
}
