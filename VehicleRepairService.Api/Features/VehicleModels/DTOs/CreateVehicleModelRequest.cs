using System.ComponentModel.DataAnnotations;

namespace Features.VehicleModels.DTOs;

public sealed record CreateVehicleModelRequest(
  [property: Required] [property: StringLength(100)] string Name
);
