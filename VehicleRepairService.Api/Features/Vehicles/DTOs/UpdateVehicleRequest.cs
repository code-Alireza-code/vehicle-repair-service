using System.ComponentModel.DataAnnotations;
using Common.Validation;

namespace Features.Vehicles.DTOs;

public sealed record UpdateVehicleRequest(
  [property: Range(1, int.MaxValue)] int VehicleModelId,
  [property: Range(1, int.MaxValue)] int Year,
  [property: Required] [property: RegularExpression(@"^[0-9]{2}$")] string LicensePlateFirstPart,
  [property: Required] [property: PersianLetter] string LicensePlateLetter,
  [property: Required] [property: RegularExpression(@"^[0-9]{3}$")] string LicensePlateSecondPart,
  [property: Required] [property: RegularExpression(@"^[0-9]{2}$")] string LicensePlateRegionCode
);
