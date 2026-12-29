import { createFileRoute } from "@tanstack/react-router";

import AdminVehicleModels from "@/features/vehicle-models/components/AdminVehicleModels";

export const Route = createFileRoute("/admin/vehicle-models")({
  component: AdminVehicleModels,
});
