namespace Entities;

public sealed class Appointment
{
  public int Id { get; set; }

  public string CustomerId { get; set; } = string.Empty;

  public int VehicleId { get; set; }

  public int ServiceId { get; set; }

  public DateTime AppointmentDateTime { get; set; }

  public AppointmentStatus Status { get; set; }

  public decimal PriceSnapshot { get; set; }

  public string? Notes { get; set; }

  public DateTime CreatedAt { get; set; }

  public ApplicationUser Customer { get; set; } = null!;

  public Vehicle Vehicle { get; set; } = null!;

  public Service Service { get; set; } = null!;
}
