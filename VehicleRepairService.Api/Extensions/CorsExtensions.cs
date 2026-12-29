namespace Extensions;

public static class CorsExtension
{
  public static IServiceCollection AddCorsConfiguration(
    this IServiceCollection services,
    IConfiguration configuration
  )
  {
    var allowedOrigin =
      configuration["Cors:AllowedOrigin"]
      ?? throw new InvalidOperationException("Cors:AllowedOrigin configuration is missing");

    services.AddCors(options =>
    {
      options.AddPolicy(
        "Frontend",
        policy =>
        {
          policy.WithOrigins(allowedOrigin).AllowAnyHeader().AllowAnyMethod().AllowCredentials();
        }
      );
    });

    return services;
  }

  public static WebApplication UseCorsConfiguration(this WebApplication app)
  {
    app.UseCors("Frontend");

    return app;
  }
}
