import { api } from "@/lib/api";
import type { AdminAppointment } from "../types/adminAppointment.types";

export async function getAdminAppointments(): Promise<AdminAppointment[]> {
  const { data } = await api.get<AdminAppointment[]>("/admin/appointments");
  return data;
}
