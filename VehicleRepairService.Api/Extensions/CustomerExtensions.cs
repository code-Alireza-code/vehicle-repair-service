using Features.Customers.Service;

namespace Extensions;

public static class CustomerExtensions
{
  public static IServiceCollection AddCustomerServices(this IServiceCollection services)
  {
    services.AddScoped<ICustomerService, CustomerService>();

    return services;
  }
}
