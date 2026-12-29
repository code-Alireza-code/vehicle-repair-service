import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateVehicle } from "../api/vehicles.api";
import type { VehicleRequest } from "../types/vehicle.types";

export function useUpdateVehicle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: { id: number; request: VehicleRequest }) =>
      updateVehicle(id, request),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },
  });
}
