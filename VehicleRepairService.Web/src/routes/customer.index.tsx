import { createFileRoute } from "@tanstack/react-router";

import CustomerDashboard from "@/features/dashboard/components/customer/CustomerDashboard";

export const Route = createFileRoute("/customer/")({
  component: CustomerDashboard,
});
