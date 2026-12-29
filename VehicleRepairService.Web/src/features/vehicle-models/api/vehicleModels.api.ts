import { api } from "@/lib/api";
import type {
  CreateVehicleModelRequest,
  UpdateVehicleModelRequest,
  VehicleModel,
} from "../types/vehicleModel.types";

export async function getVehicleModels(): Promise<VehicleModel[]> {
  const { data } = await api.get<VehicleModel[]>("/vehicle-models");
  return data;
}

export async function createVehicleModel(
  data: CreateVehicleModelRequest,
): Promise<void> {
  await api.post("/vehicle-models", data);
}

export async function updateVehicleModel(
  id: number,
  data: UpdateVehicleModelRequest,
): Promise<void> {
  await api.put(`/vehicle-models/${id}`, data);
}
