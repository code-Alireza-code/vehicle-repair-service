using Features.VehicleModels.Service;

namespace Extensions;

public static class VehicleModelExtensions
{
  public static IServiceCollection AddVehicleModelsServices(this IServiceCollection services)
  {
    services.AddScoped<IVehicleModelService, VehicleModelService>();

    return services;
  }
}
