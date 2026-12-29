import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateVehicleModel } from "../api/vehicleModels.api";

export function useUpdateVehicleModel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: import("../types/vehicleModel.types").UpdateVehicleModelRequest;
    }) => updateVehicleModel(id, data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["vehicle-models"],
      });
    },
  });
}
