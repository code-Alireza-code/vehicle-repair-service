using Common;
using Features.Services.DTOs;
using Features.Services.Service;

namespace Features.Services;

public static class ServiceEndpoints
{
  public static IEndpointRouteBuilder MapServiceEndpoints(this IEndpointRouteBuilder app)
  {
    var group = app.MapGroup("/api/services");

    group.MapGet("/", GetAllAsync);
    group.MapGet("/{id:int}", GetByIdAsync);
    group.MapPost("/", CreateAsync).RequireAuthorization(policy => policy.RequireRole("Admin"));
    group
      .MapPut("/{id:int}", UpdateAsync)
      .RequireAuthorization(policy => policy.RequireRole("Admin"));
    group
      .MapDelete("/{id:int}", DeactivateAsync)
      .RequireAuthorization(policy => policy.RequireRole("Admin"));

    return app;
  }

  private static async Task<IResult> GetAllAsync(
    IServiceService service,
    CancellationToken cancellationToken
  )
  {
    var services = await service.GetAllAsync(cancellationToken);

    return Results.Ok(services);
  }

  private static async Task<IResult> GetByIdAsync(
    int id,
    IServiceService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.GetByIdAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> CreateAsync(
    CreateServiceRequest request,
    IServiceService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.CreateAsync(request, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Created($"/api/services/{result.Value!.Id}", result.Value);
  }

  private static async Task<IResult> UpdateAsync(
    int id,
    UpdateServiceRequest request,
    IServiceService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.UpdateAsync(id, request, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> DeactivateAsync(
    int id,
    IServiceService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.DeactivateAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.NoContent();
  }
}
