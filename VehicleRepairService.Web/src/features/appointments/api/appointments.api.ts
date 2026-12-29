import { api } from "@/lib/api";
import type {
  Appointment,
  CreateAppointmentRequest,
} from "../types/appointment.types";

export async function getAppointments(): Promise<Appointment[]> {
  const { data } = await api.get<Appointment[]>("/appointments");

  return data;
}

export async function cancelAppointment(id: number): Promise<void> {
  await api.patch(`/appointments/${id}/cancel`);
}

export async function createAppointment(
  request: CreateAppointmentRequest,
): Promise<Appointment> {
  const { data } = await api.post<Appointment>("/appointments", request);
  return data;
}
