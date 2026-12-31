import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import AppointmentBooking from "@/features/appointments/components/AppointmentBooking";

const searchSchema = z.object({
  serviceId: z.coerce.number().int().positive().optional().catch(undefined),
});

function BookingRoute() {
  const { serviceId } = Route.useSearch();

  return <AppointmentBooking initialServiceId={serviceId ?? null} />;
}

export const Route = createFileRoute("/customer/appointments/new")({
  validateSearch: searchSchema,
  component: BookingRoute,
});
