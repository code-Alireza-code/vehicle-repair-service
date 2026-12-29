import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createService } from "../api/services.api";

export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createService,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["services"],
      });
    },
  });
}
