namespace Features.Appointments;

public static class AppointmentErrorCodes
{
  public const string NotFound = "Appointment.NotFound";
  public const string VehicleNotFound = "Appointment.VehicleNotFound";
  public const string InvalidService = "Appointment.InvalidService";
  public const string VehicleHasActiveAppointment = "Appointment.VehicleHasActiveAppointment";
  public const string InvalidAppointmentDate = "Appointment.InvalidAppointmentDate";
  public const string InvalidStatusTransition = "Appointment.InvalidStatusTransition";
  public const string CannotCancelAppointment = "Appointment.CannotCancelAppointment";
}
