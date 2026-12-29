import { useQuery } from "@tanstack/react-query";

import { getVehicleModels } from "../api/vehicleModels.api";

export function useVehicleModels() {
  return useQuery({
    queryKey: ["vehicle-models"],
    queryFn: getVehicleModels,
  });
}
