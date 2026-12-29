import { createFileRoute } from "@tanstack/react-router";

import AdminDashboard from "@/features/dashboard/components/admin/AdminDashboard";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});
