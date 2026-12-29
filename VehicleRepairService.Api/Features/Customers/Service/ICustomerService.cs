using Common;
using Features.Customers.DTOs;

namespace Features.Customers.Service;

public interface ICustomerService
{
  Task<IReadOnlyList<AdminCustomerResponse>> GetAllAsync(CancellationToken cancellationToken);

  Task<Result<AdminCustomerResponse>> GetByIdAsync(string id, CancellationToken cancellationToken);
}
