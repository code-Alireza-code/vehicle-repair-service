import { useQuery } from "@tanstack/react-query";

import { getAdminCustomerAppointments } from "../api/adminCustomerDetails.api";

export function useAdminCustomerAppointments(customerId: string) {
  return useQuery({
    queryKey: ["admin", "customers", customerId, "appointments"],
    queryFn: () => getAdminCustomerAppointments(customerId),
    enabled: Boolean(customerId),
  });
}
