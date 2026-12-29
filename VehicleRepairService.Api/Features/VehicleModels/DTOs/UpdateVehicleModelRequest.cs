using System.ComponentModel.DataAnnotations;

namespace Features.VehicleModels.DTOs;

public sealed record UpdateVehicleModelRequest(
  [property: Required] [property: StringLength(100)] string Name,
  [property: Required] bool IsActive
);
