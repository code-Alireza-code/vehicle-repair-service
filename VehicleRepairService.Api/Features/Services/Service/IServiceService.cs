using Common;
using Features.Services.DTOs;

namespace Features.Services.Service;

public interface IServiceService
{
  Task<IReadOnlyList<ServiceResponse>> GetAllAsync(CancellationToken cancellationToken);

  Task<Result<ServiceResponse>> GetByIdAsync(int id, CancellationToken cancellationToken);

  Task<Result<ServiceResponse>> CreateAsync(
    CreateServiceRequest request,
    CancellationToken cancellationToken
  );

  Task<Result<ServiceResponse>> UpdateAsync(
    int id,
    UpdateServiceRequest request,
    CancellationToken cancellationToken
  );

  Task<Result> DeactivateAsync(int id, CancellationToken cancellationToken);
}
