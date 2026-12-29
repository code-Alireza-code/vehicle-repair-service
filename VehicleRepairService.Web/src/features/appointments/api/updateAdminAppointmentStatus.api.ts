import { api } from "@/lib/api";

export type UpdateAdminAppointmentStatusRequest = {
  status: 0 | 1 | 2 | 3;
};

export async function updateAdminAppointmentStatus(
  appointmentId: number,
  data: UpdateAdminAppointmentStatusRequest,
): Promise<void> {
  await api.patch(`/admin/appointments/${appointmentId}/status`, data);
}
