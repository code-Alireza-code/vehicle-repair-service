import { createFileRoute } from "@tanstack/react-router";

import CustomerVehicles from "@/features/vehicles/components/CustomerVehicles";

export const Route = createFileRoute("/customer/vehicles")({
  component: CustomerVehicles,
});
