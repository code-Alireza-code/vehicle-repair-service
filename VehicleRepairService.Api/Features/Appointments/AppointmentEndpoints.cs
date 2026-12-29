using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Common;
using Features.Appointments.DTOs;
using Features.Appointments.Service;

namespace Features.Appointments;

public static class AppointmentEndpoints
{
  public static IEndpointRouteBuilder MapAppointmentEndpoints(this IEndpointRouteBuilder app)
  {
    var customerGroup = app.MapGroup("/api/appointments")
      .RequireAuthorization(policy => policy.RequireRole("Customer"));

    customerGroup.MapPost("/", CreateAsync);
    customerGroup.MapGet("/", GetAllAsync);
    customerGroup.MapGet("/{id:int}", GetByIdAsync);
    customerGroup.MapPatch("/{id:int}/cancel", CancelAsync);

    var adminGroup = app.MapGroup("/api/admin/appointments")
      .RequireAuthorization(policy => policy.RequireRole("Admin"));

    adminGroup.MapGet("/", GetAllForAdminAsync);
    adminGroup.MapGet("/{id:int}", GetByIdForAdminAsync);
    adminGroup.MapPatch("/{id:int}/status", UpdateStatusAsync);

    return app;
  }

  private static async Task<IResult> CreateAsync(
    CreateAppointmentRequest request,
    ClaimsPrincipal user,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var customerId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);

    if (customerId is null)
      return Results.Unauthorized();

    var result = await service.CreateAsync(request, customerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Created($"/api/appointments/{result.Value!.Id}", result.Value);
  }

  private static async Task<IResult> GetAllAsync(
    ClaimsPrincipal user,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var customerId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);

    if (customerId is null)
      return Results.Unauthorized();

    var appointments = await service.GetAllAsync(customerId, cancellationToken);

    return Results.Ok(appointments);
  }

  private static async Task<IResult> GetByIdAsync(
    int id,
    ClaimsPrincipal user,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var customerId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);

    if (customerId is null)
      return Results.Unauthorized();

    var result = await service.GetByIdAsync(id, customerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> CancelAsync(
    int id,
    ClaimsPrincipal user,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var customerId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);

    if (customerId is null)
      return Results.Unauthorized();

    var result = await service.CancelAsync(id, customerId, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.NoContent();
  }

  private static async Task<IResult> GetAllForAdminAsync(
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var appointments = await service.GetAllForAdminAsync(cancellationToken);

    return Results.Ok(appointments);
  }

  private static async Task<IResult> GetByIdForAdminAsync(
    int id,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.GetByIdForAdminAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> UpdateStatusAsync(
    int id,
    UpdateAppointmentStatusRequest request,
    IAppointmentService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.UpdateStatusAsync(id, request.Status, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }
}
