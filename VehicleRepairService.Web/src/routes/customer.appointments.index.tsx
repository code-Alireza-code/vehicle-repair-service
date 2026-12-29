import { createFileRoute } from "@tanstack/react-router";
import CustomerAppointments from "@/features/appointments/components/CustomerAppointments";

export const Route = createFileRoute("/customer/appointments/")({
  component: CustomerAppointments,
});
