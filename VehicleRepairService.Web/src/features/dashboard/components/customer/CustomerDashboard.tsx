import { CarFront, CalendarDays } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { useAppointments } from "@/features/appointments/hooks/useAppointments";
import type { Appointment } from "@/features/appointments/types/appointment.types";
import { useVehicles } from "@/features/vehicles/hooks/useVehicles";
import { useAuth } from "@/providers/AuthProvider";

import { CustomerSummaryCard } from "./CustomerSummaryCard";
import { QuickActions } from "./QuickActions";
import { UpcomingAppointments } from "./UpcomingAppointments";

function getUpcomingAppointments(appointments: Appointment[]) {
  const now = Date.now();

  return appointments
    .filter(
      (appointment) =>
        (appointment.status === "Pending" ||
          appointment.status === "Confirmed") &&
        new Date(appointment.appointmentDateTime).getTime() > now,
    )
    .sort(
      (a, b) =>
        new Date(a.appointmentDateTime).getTime() -
        new Date(b.appointmentDateTime).getTime(),
    );
}

export default function CustomerDashboard() {
  const { user } = useAuth();

  const vehiclesQuery = useVehicles();
  const appointmentsQuery = useAppointments();

  const upcomingAppointments = getUpcomingAppointments(
    appointmentsQuery.data ?? [],
  );

  return (
    <div>
      <PageHeader
        title={`سلام ${user?.username ?? ""}، خوش آمدید`}
        description="از اینجا می‌توانید خودروها و نوبت‌های تعمیر خود را مدیریت کنید."
      />

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CustomerSummaryCard
          title="خودروهای من"
          value={vehiclesQuery.data?.length}
          isLoading={vehiclesQuery.isPending}
          isError={vehiclesQuery.isError}
          icon={<CarFront className="size-6" />}
          href="/customer/vehicles"
        />

        <CustomerSummaryCard
          title="نوبت‌های پیش رو"
          value={upcomingAppointments.length}
          isLoading={appointmentsQuery.isPending}
          isError={appointmentsQuery.isError}
          icon={<CalendarDays className="size-6" />}
          href="/customer/appointments"
        />
      </div>

      <UpcomingAppointments
        appointments={upcomingAppointments}
        isLoading={appointmentsQuery.isPending}
        isError={appointmentsQuery.isError}
        onRetry={() => appointmentsQuery.refetch()}
      />

      <QuickActions />
    </div>
  );
}
