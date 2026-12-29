using Common;
using Data;
using Features.Customers.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Features.Customers.Service;

public sealed class CustomerService(ApplicationDbContext dbContext) : ICustomerService
{
  public async Task<IReadOnlyList<AdminCustomerResponse>> GetAllAsync(
    CancellationToken cancellationToken
  )
  {
    return await dbContext
      .Users.AsNoTracking()
      .Where(user =>
        dbContext.UserRoles.Any(userRole =>
          userRole.UserId == user.Id
          && dbContext.Roles.Any(role => role.Id == userRole.RoleId && role.Name == "Customer")
        )
      )
      .Select(user => new AdminCustomerResponse(
        user.Id,
        user.UserName!,
        dbContext.Vehicles.Count(v => v.OwnerId == user.Id),
        dbContext.Appointments.Count(a => a.CustomerId == user.Id)
      ))
      .ToListAsync(cancellationToken);
  }

  public async Task<Result<AdminCustomerResponse>> GetByIdAsync(
    string id,
    CancellationToken cancellationToken
  )
  {
    var customer = await dbContext
      .Users.AsNoTracking()
      .Where(user =>
        user.Id == id
        && dbContext.UserRoles.Any(userRole =>
          userRole.UserId == user.Id
          && dbContext.Roles.Any(role => role.Id == userRole.RoleId && role.Name == "Customer")
        )
      )
      .Select(user => new AdminCustomerResponse(
        user.Id,
        user.UserName!,
        dbContext.Vehicles.Count(v => v.OwnerId == user.Id),
        dbContext.Appointments.Count(a => a.CustomerId == user.Id)
      ))
      .SingleOrDefaultAsync(cancellationToken);

    if (customer is null)
    {
      return Result<AdminCustomerResponse>.Failure(
        new Error(CustomerErrorCodes.NotFound, "user not found.")
      );
    }

    return Result<AdminCustomerResponse>.Success(customer);
  }
}
