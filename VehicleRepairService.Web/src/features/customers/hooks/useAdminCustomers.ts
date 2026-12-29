import { useQuery } from "@tanstack/react-query";

import { getAdminCustomers } from "../api/adminCustomers.api";

export function useAdminCustomers() {
  return useQuery({
    queryKey: ["admin", "customers"],
    queryFn: getAdminCustomers,
  });
}
