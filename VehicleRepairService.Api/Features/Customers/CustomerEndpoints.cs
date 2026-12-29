using Common;
using Features.Appointments.Service;
using Features.Customers.Service;

namespace Features.Customers;

public static class CustomerEndpoints
{
  public static IEndpointRouteBuilder MapCustomerEndpoints(this IEndpointRouteBuilder app)
  {
    var group = app.MapGroup("/api/admin/customers")
      .RequireAuthorization(policy => policy.RequireRole("Admin"));

    group.MapGet("/", GetAllAsync);
    group.MapGet("/{id}", GetByIdAsync);
    group.MapGet("/{id}/appointments", GetCustomerAppointmentsAsync);

    return app;
  }

  private static async Task<IResult> GetAllAsync(
    ICustomerService service,
    CancellationToken cancellationToken
  )
  {
    var customers = await service.GetAllAsync(cancellationToken);

    return Results.Ok(customers);
  }

  private static async Task<IResult> GetByIdAsync(
    string id,
    ICustomerService service,
    CancellationToken cancellationToken
  )
  {
    var result = await service.GetByIdAsync(id, cancellationToken);

    if (!result.Succeeded)
      return ErrorHttpMapper.ToHttpResult(result.Error!);

    return Results.Ok(result.Value);
  }

  private static async Task<IResult> GetCustomerAppointmentsAsync(
    string id,
    IAppointmentService appointmentService,
    ICustomerService customerService,
    CancellationToken cancellationToken
  )
  {
    var customer = await customerService.GetByIdAsync(id, cancellationToken);

    if (!customer.Succeeded)
      return ErrorHttpMapper.ToHttpResult(customer.Error!);

    var appointments = await appointmentService.GetAllForCustomerAsync(id, cancellationToken);

    return Results.Ok(appointments);
  }
}
