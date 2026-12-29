import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createVehicleModel } from "../api/vehicleModels.api";

export function useCreateVehicleModel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicleModel,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["vehicle-models"],
      });
    },
  });
}
