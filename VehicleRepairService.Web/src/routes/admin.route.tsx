import { createFileRoute, Outlet } from "@tanstack/react-router";

import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { AdminLayout } from "@/layouts/AdminLayout";

export const Route = createFileRoute("/admin")({
  component: AdminLayoutRoute,
});

function AdminLayoutRoute() {
  return (
    <ProtectedRoute allowedRoles={["Admin"]}>
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    </ProtectedRoute>
  );
}
