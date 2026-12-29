import { api } from "@/lib/api";
import type { Vehicle, VehicleRequest } from "../types/vehicle.types";

export async function getVehicles(): Promise<Vehicle[]> {
  const { data } = await api.get<Vehicle[]>("/vehicles");

  return data;
}

export async function createVehicle(request: VehicleRequest): Promise<Vehicle> {
  const { data } = await api.post<Vehicle>("/vehicles", request);

  return data;
}

export async function updateVehicle(
  id: number,
  request: VehicleRequest,
): Promise<Vehicle> {
  const { data } = await api.put<Vehicle>(`/vehicles/${id}`, request);

  return data;
}

export async function deleteVehicle(id: number): Promise<void> {
  await api.delete(`/vehicles/${id}`);
}
