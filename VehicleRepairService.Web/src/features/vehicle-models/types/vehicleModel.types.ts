export type VehicleModel = {
  id: number;
  name: string;
  isActive: boolean;
};

export type CreateVehicleModelRequest = {
  name: string;
};

export type UpdateVehicleModelRequest = {
  name: string;
  isActive: boolean;
};
