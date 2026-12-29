using Features.Services.Service;

namespace Extensions;

public static class ServiceExtensions
{
  public static IServiceCollection AddServiceServices(this IServiceCollection services)
  {
    services.AddScoped<IServiceService, ServiceService>();

    return services;
  }
}
