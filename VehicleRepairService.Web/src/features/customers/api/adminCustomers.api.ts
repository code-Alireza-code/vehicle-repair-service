import { api } from "@/lib/api";
import type { AdminCustomer } from "../types/adminCustomers.types";

export async function getAdminCustomers(): Promise<AdminCustomer[]> {
  const { data } = await api.get<AdminCustomer[]>("/admin/customers");
  return data;
}
