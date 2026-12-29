using Features.Appointments.Service;

namespace Extensions;

public static class AppointmentExtensions
{
  public static IServiceCollection AddAppointmentServices(this IServiceCollection services)
  {
    services.AddScoped<IAppointmentService, AppointmentService>();

    return services;
  }
}
