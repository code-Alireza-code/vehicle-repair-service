import { useQuery } from "@tanstack/react-query";

import { getAdminCustomer } from "../api/adminCustomerDetails.api";

export function useAdminCustomer(customerId: string) {
  return useQuery({
    queryKey: ["admin", "customers", customerId],
    queryFn: () => getAdminCustomer(customerId),
    enabled: Boolean(customerId),
  });
}
