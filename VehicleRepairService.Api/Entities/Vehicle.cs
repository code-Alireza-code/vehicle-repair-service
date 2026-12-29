namespace Entities;

public sealed class Vehicle
{
  public int Id { get; set; }

  public string OwnerId { get; set; } = string.Empty;

  public int VehicleModelId { get; set; }

  public int Year { get; set; }

  public string LicensePlateFirstPart { get; set; } = string.Empty;

  public string LicensePlateLetter { get; set; } = string.Empty;

  public string LicensePlateSecondPart { get; set; } = string.Empty;

  public string LicensePlateRegionCode { get; set; } = string.Empty;

  public ApplicationUser Owner { get; set; } = null!;

  public VehicleModel VehicleModel { get; set; } = null!;
}
