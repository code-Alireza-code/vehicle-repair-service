import { createFileRoute } from "@tanstack/react-router";

import AdminCustomers from "@/features/customers/components/AdminCustomers";

export const Route = createFileRoute("/admin/customers/")({
  component: AdminCustomers,
});
