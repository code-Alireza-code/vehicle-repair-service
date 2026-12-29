namespace Features.Vehicles.DTOs;

public sealed record VehicleResponse(
  int Id,
  int VehicleModelId,
  string VehicleModelName,
  int Year,
  string LicensePlateFirstPart,
  string LicensePlateLetter,
  string LicensePlateSecondPart,
  string LicensePlateRegionCode
);
