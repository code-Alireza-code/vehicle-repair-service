export type Vehicle = {
  id: number;
  vehicleModelId: number;
  vehicleModelName: string;
  year: number;
  licensePlateFirstPart: string;
  licensePlateLetter: string;
  licensePlateSecondPart: string;
  licensePlateRegionCode: string;
};

export type VehicleRequest = {
  vehicleModelId: number;
  year: number;
  licensePlateFirstPart: string;
  licensePlateLetter: string;
  licensePlateSecondPart: string;
  licensePlateRegionCode: string;
};
