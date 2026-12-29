import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAdminAppointmentStatus } from "../api/updateAdminAppointmentStatus.api";

type Variables = {
  appointmentId: number;
  status: 0 | 1 | 2 | 3;
};
export function useUpdateAdminAppointmentStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ appointmentId, status }: Variables) =>
      updateAdminAppointmentStatus(appointmentId, { status }),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["admin", "appointments"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["admin", "customers"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["appointments"],
        }),
      ]);
    },
  });
}
