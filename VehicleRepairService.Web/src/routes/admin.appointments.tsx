import { createFileRoute } from "@tanstack/react-router";

import AdminAppointments from "@/features/appointments/components/AdminAppointments";

export const Route = createFileRoute("/admin/appointments")({
  component: AdminAppointments,
});
