import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createVehicle } from "../api/vehicles.api";
import type { VehicleRequest } from "../types/vehicle.types";

export function useCreateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: VehicleRequest) => createVehicle(request),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });
}
