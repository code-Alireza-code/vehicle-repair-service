import { createFileRoute } from "@tanstack/react-router";

import CustomerServices from "@/features/services/components/CustomerServices";

export const Route = createFileRoute("/customer/services")({
  component: CustomerServices,
});
