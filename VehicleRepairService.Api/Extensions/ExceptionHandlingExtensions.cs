using Infrastructure.ExceptionHandling;

namespace Extensions;

public static class ExceptionHandlingExtensions
{
  public static IServiceCollection AddExceptionHandling(this IServiceCollection services)
  {
    services.AddProblemDetails();
    services.AddExceptionHandler<GlobalExceptionHandler>();

    return services;
  }

  public static WebApplication UseGlobalExceptionHandler(this WebApplication app)
  {
    app.UseExceptionHandler();

    return app;
  }
}
