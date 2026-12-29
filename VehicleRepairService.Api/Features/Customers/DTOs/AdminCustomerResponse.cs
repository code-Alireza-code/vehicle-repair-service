namespace Features.Customers.DTOs;

public sealed record AdminCustomerResponse(
  string Id,
  string Username,
  int VehicleCount,
  int AppointmentCount
);
