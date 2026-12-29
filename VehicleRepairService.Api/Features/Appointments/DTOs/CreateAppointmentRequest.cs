using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Common.Serialization;

namespace Features.Appointments.DTOs;

public sealed record CreateAppointmentRequest
{
  [Range(1, int.MaxValue)]
  public int VehicleId { get; init; }

  [Range(1, int.MaxValue)]
  public int ServiceId { get; init; }

  [JsonConverter(typeof(ExplicitOffsetDateTimeOffsetConverter))]
  public DateTimeOffset AppointmentDateTime { get; init; }

  [StringLength(500)]
  public string? Notes { get; init; }
}
