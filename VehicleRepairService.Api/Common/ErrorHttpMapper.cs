using Features.Appointments;
using Features.Auth;
using Features.Customers;
using Features.Services;
using Features.VehicleModels;
using Features.Vehicles;

namespace Common;

public static class ErrorHttpMapper
{
  public static int GetStatusCode(Error error)
  {
    return error.Code switch
    {
      // # Auth
      AuthErrorCodes.InvalidCredentials => StatusCodes.Status401Unauthorized,
      AuthErrorCodes.InvalidRefreshToken => StatusCodes.Status401Unauthorized,
      AuthErrorCodes.RegistrationFailed => StatusCodes.Status400BadRequest,
      AuthErrorCodes.UsernameAlreadyExists => StatusCodes.Status409Conflict,

      //# VehicleModel
      VehicleModelErrorCodes.NotFound => StatusCodes.Status404NotFound,
      VehicleModelErrorCodes.NameAlreadyExists => StatusCodes.Status409Conflict,

      //# Vehicle
      VehicleErrorCodes.NotFound => StatusCodes.Status404NotFound,
      VehicleErrorCodes.InvalidVehicleModel => StatusCodes.Status400BadRequest,
      VehicleErrorCodes.HasActiveAppointments => StatusCodes.Status409Conflict,
      VehicleErrorCodes.LicensePlateAlreadyExists => StatusCodes.Status409Conflict,

      //# Service
      ServiceErrorCodes.NotFound => StatusCodes.Status404NotFound,
      ServiceErrorCodes.NameAlreadyExists => StatusCodes.Status409Conflict,

      // # Appointments
      AppointmentErrorCodes.NotFound => StatusCodes.Status404NotFound,
      AppointmentErrorCodes.VehicleNotFound => StatusCodes.Status404NotFound,
      AppointmentErrorCodes.InvalidService => StatusCodes.Status400BadRequest,
      AppointmentErrorCodes.VehicleHasActiveAppointment => StatusCodes.Status409Conflict,
      AppointmentErrorCodes.InvalidAppointmentDate => StatusCodes.Status400BadRequest,
      AppointmentErrorCodes.InvalidStatusTransition => StatusCodes.Status409Conflict,
      AppointmentErrorCodes.CannotCancelAppointment => StatusCodes.Status409Conflict,

      // # Customers

      CustomerErrorCodes.NotFound => StatusCodes.Status404NotFound,

      //# Default
      _ => StatusCodes.Status500InternalServerError,
    };
  }

  public static IResult ToHttpResult(Error error)
  {
    var statusCode = GetStatusCode(error);

    return Results.Problem(statusCode: statusCode, title: error.Message);
  }
}
