using Common;
using Features.VehicleModels.DTOs;

namespace Features.VehicleModels.Service;

public interface IVehicleModelService
{
  Task<IReadOnlyList<VehicleModelResponse>> GetAllAsync(CancellationToken cancellationToken);

  Task<Result<VehicleModelResponse>> GetByIdAsync(int id, CancellationToken cancellationToken);

  Task<Result<VehicleModelResponse>> CreateAsync(
    CreateVehicleModelRequest request,
    CancellationToken cancellationToken
  );

  Task<Result<VehicleModelResponse>> UpdateAsync(
    int id,
    UpdateVehicleModelRequest request,
    CancellationToken cancellationToken
  );

  Task<Result> DeactivateAsync(int id, CancellationToken cancellationToken);
}
