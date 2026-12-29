import { api } from "@/lib/api";
import type { AdminCustomer } from "../types/adminCustomer.types";
import type { AdminAppointment } from "@/features/appointments/types/adminAppointment.types";

export async function getAdminCustomer(
  customerId: string,
): Promise<AdminCustomer> {
  const { data } = await api.get<AdminCustomer>(
    `/admin/customers/${customerId}`,
  );

  return data;
}

export async function getAdminCustomerAppointments(
  customerId: string,
): Promise<AdminAppointment[]> {
  const { data } = await api.get<AdminAppointment[]>(
    `/admin/customers/${customerId}/appointments`,
  );

  return data;
}
