namespace Infrastructure.Security;

public sealed class OriginValidationEndpointFilter(IConfiguration configuration) : IEndpointFilter
{
  public async ValueTask<object?> InvokeAsync(
    EndpointFilterInvocationContext context,
    EndpointFilterDelegate next
  )
  {
    var origin = context.HttpContext.Request.Headers.Origin;

    var allowedOrigin = configuration["Cors:AllowedOrigin"];

    if (
      string.IsNullOrWhiteSpace(origin)
      || !string.Equals(origin, allowedOrigin, StringComparison.OrdinalIgnoreCase)
    )
    {
      return Results.Problem(
        statusCode: StatusCodes.Status403Forbidden,
        title: "Origin is not allowed."
      );
    }

    return await next(context);
  }
}
