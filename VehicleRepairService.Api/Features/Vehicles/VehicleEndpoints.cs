using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Common;
using Features.Vehicles.DTOs;
using Features.Vehicles.Service;
using Microsoft.AspNetCore.Mvc;

namespace Features.Vehicles;

public static class VehicleEndpoints
{
  public static IEndpointRouteBuilder MapVehicleEndpoints(this IEndpointRouteBuilder endpoints)
  {
    var group = endpoints
      .MapGroup("/api/vehicles")
      .RequireAuthorization(policy => policy.RequireRole("Customer"));

    group.MapGet("/", GetAll);
    group.MapGet("/{id:int}", GetById);
    group.MapPost("/", Create);
    group.MapPut("/{id:int}", Update);
    group.MapDelete("/{id:int}", Delete);

    return endpoints;
  }

  private static async Task<IResult> GetAll(
    ClaimsPrincipal user,
    IVehicleService vehicleService,
    CancellationToken cancellationToken
  )
  {
    var ownerId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    if (ownerId is null)
    {
      return Results.Unauthorized();
    }

    var vehicles = await vehicleService.GetAllAsync(ownerId, cancellationToken);

    return Results.Ok(vehicles);
  }

  private static async Task<IResult> GetById(
    int id,
    ClaimsPrincipal user,
    IVehicleService vehicleService,
    CancellationToken cancellationToken
  )
  {
    var ownerId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    if (ownerId is null)
    {
      return Results.Unauthorized();
    }

    var result = await vehicleService.GetByIdAsync(id, ownerId, cancellationToken);

    if (!result.Succeeded)
    {
      return ErrorHttpMapper.ToHttpResult(result.Error!);
    }

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> Create(
    CreateVehicleRequest request,
    ClaimsPrincipal user,
    IVehicleService vehicleService,
    CancellationToken cancellationToken
  )
  {
    var ownerId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    if (ownerId is null)
      return Results.Unauthorized();

    var result = await vehicleService.CreateAsync(request, ownerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Created($"/api/vehicles/{result.Value!.Id}", result.Value);
  }

  private static async Task<IResult> Update(
    int id,
    UpdateVehicleRequest request,
    ClaimsPrincipal user,
    IVehicleService vehicleService,
    CancellationToken cancellationToken
  )
  {
    var ownerId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    if (ownerId is null)
      return Results.Unauthorized();

    var result = await vehicleService.UpdateAsync(id, request, ownerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> Delete(
    int id,
    ClaimsPrincipal user,
    IVehicleService vehicleService,
    CancellationToken cancellationToken
  )
  {
    var ownerId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    if (ownerId is null)
      return Results.Unauthorized();

    var result = await vehicleService.DeleteAsync(id, ownerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.NoContent();
  }
}
