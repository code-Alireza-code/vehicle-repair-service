import { api } from "@/lib/api";

import type {
  CreateServiceRequest,
  Service,
  UpdateServiceRequest,
} from "../types/service.types";

export async function getServices(): Promise<Service[]> {
  const { data } = await api.get<Service[]>("/services");
  return data;
}

export async function createService(data: CreateServiceRequest): Promise<void> {
  await api.post("/services", data);
}

export async function updateService(
  id: number,
  data: UpdateServiceRequest,
): Promise<void> {
  await api.put(`/services/${id}`, data);
}
