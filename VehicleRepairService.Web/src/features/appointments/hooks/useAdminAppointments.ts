import { useQuery } from "@tanstack/react-query";

import { getAdminAppointments } from "../api/adminAppointments.api";

export function useAdminAppointments() {
  return useQuery({
    queryKey: ["admin", "appointments"],
    queryFn: getAdminAppointments,
  });
}
