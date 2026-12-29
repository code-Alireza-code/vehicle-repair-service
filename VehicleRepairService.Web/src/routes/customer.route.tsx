import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { CustomerLayout } from "@/layouts/CustomerLayout";

export const Route = createFileRoute("/customer")({
  component: CustomerLayoutRoute,
});

function CustomerLayoutRoute() {
  return (
    <ProtectedRoute allowedRoles={["Customer"]}>
      <CustomerLayout>
        <Outlet />
      </CustomerLayout>
    </ProtectedRoute>
  );
}
