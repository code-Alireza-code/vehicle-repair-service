using System.Threading.RateLimiting;

namespace Extensions;

public static class RateLimiterExtensions
{
  public static IServiceCollection AddRateLimiterConfiguration(this IServiceCollection services)
  {
    services.AddRateLimiter(options =>
    {
      options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

      options.AddPolicy(
        "Login",
        context =>
          RateLimitPartition.GetFixedWindowLimiter(
            partitionKey: context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            factory: _ => new FixedWindowRateLimiterOptions
            {
              PermitLimit = 5,
              Window = TimeSpan.FromMinutes(1),
              QueueLimit = 0,
              AutoReplenishment = true,
            }
          )
      );
    });

    return services;
  }
}
