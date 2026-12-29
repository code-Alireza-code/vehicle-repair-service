import { createFileRoute } from "@tanstack/react-router";

import AdminServices from "@/features/services/components/AdminServices";

export const Route = createFileRoute("/admin/services")({
  component: AdminServices,
});
