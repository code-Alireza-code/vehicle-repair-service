namespace Features.Appointments.DTOs;

public sealed record AdminAppointmentResponse(
  int Id,
  string CustomerId,
  string CustomerUsername,
  int VehicleId,
  string VehicleModelName,
  int VehicleYear,
  string LicensePlateFirstPart,
  string LicensePlateLetter,
  string LicensePlateSecondPart,
  string LicensePlateRegionCode,
  int ServiceId,
  string ServiceName,
  DateTime AppointmentDateTime,
  string Status,
  decimal Price,
  string? Notes,
  DateTime CreatedAt
);
