using Features.Vehicles.Service;

namespace Extensions;

public static class VehicleExtensions
{
  public static IServiceCollection AddVehicleServices(this IServiceCollection services)
  {
    services.AddScoped<IVehicleService, Features.Vehicles.Service.VehicleService>();

    return services;
  }
}
