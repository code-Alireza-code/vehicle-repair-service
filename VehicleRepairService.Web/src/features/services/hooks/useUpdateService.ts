import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateService } from "../api/services.api";

export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: import("../types/service.types").UpdateServiceRequest;
    }) => updateService(id, data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["services"],
      });
    },
  });
}
