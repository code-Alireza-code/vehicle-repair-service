using Common;
using Features.VehicleModels.DTOs;
using Features.VehicleModels.Service;

namespace Features.VehicleModels;

public static class VehicleModelEndpoints
{
  public static IEndpointRouteBuilder MapVehicleModelEndpoints(this IEndpointRouteBuilder endpoints)
  {
    var group = endpoints.MapGroup("/api/vehicle-models").WithTags("Vehicle Models");

    group.MapGet("/", GetAllAsync);
    group.MapGet("/{id:int}", GetByIdAsync);

    //# admin-only routes :
    group.MapPost("/", CreateAsync).RequireAuthorization(policy => policy.RequireRole("Admin"));

    group
      .MapPut("/{id:int}", UpdateAsync)
      .RequireAuthorization(policy => policy.RequireRole("Admin"));

    group
      .MapDelete("/{id:int}", DeactivateAsync)
      .RequireAuthorization(policy => policy.RequireRole("Admin"));

    return endpoints;
  }

  private static async Task<IResult> GetAllAsync(
    IVehicleModelService vehicleModelService,
    CancellationToken cancellationToken
  )
  {
    var vehicleModels = await vehicleModelService.GetAllAsync(cancellationToken);

    return Results.Ok(vehicleModels);
  }

  private static async Task<IResult> GetByIdAsync(
    int id,
    IVehicleModelService vehicleModelService,
    CancellationToken cancellationToken
  )
  {
    var result = await vehicleModelService.GetByIdAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> CreateAsync(
    CreateVehicleModelRequest request,
    IVehicleModelService vehicleModelService,
    CancellationToken cancellationToken
  )
  {
    var result = await vehicleModelService.CreateAsync(request, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Created($"/api/vehicle-models/{result.Value!.Id}", result.Value);
  }

  private static async Task<IResult> UpdateAsync(
    int id,
    UpdateVehicleModelRequest request,
    IVehicleModelService vehicleModelService,
    CancellationToken cancellationToken
  )
  {
    var result = await vehicleModelService.UpdateAsync(id, request, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> DeactivateAsync(
    int id,
    IVehicleModelService vehicleModelService,
    CancellationToken cancellationToken
  )
  {
    var result = await vehicleModelService.DeactivateAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.NoContent();
  }
}
