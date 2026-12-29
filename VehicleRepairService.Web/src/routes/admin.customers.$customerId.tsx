import { createFileRoute } from "@tanstack/react-router";

import AdminCustomerDetails from "@/features/customers/components/AdminCustomerDetails";

function AdminCustomerDetailsRoute() {
  const { customerId } = Route.useParams();

  return <AdminCustomerDetails customerId={customerId} />;
}

export const Route = createFileRoute("/admin/customers/$customerId")({
  component: AdminCustomerDetailsRoute,
});
