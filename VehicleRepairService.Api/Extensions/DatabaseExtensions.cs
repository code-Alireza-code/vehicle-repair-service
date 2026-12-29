using Data;
using Microsoft.EntityFrameworkCore;

namespace Extensions;

public static class DatabaseExtensions
{
  public static IServiceCollection AddDatabase(
    this IServiceCollection services,
    IConfiguration configuration
  )
  {
    var connectionString =
      configuration.GetConnectionString("DefaultConnection")
      ?? throw new InvalidOperationException(
        "Connection string 'DefaultConnection' was not found."
      );

    services.AddDbContext<ApplicationDbContext>(options => options.UseSqlServer(connectionString));

    return services;
  }
}
