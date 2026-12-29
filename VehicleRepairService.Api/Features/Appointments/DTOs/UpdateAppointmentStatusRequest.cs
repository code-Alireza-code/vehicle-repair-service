using System.ComponentModel.DataAnnotations;
using Entities;

namespace Features.Appointments.DTOs;

public sealed record UpdateAppointmentStatusRequest
{
  [EnumDataType(typeof(AppointmentStatus))]
  public AppointmentStatus Status { get; init; }
}
