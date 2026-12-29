using Common;
using Features.Vehicles.DTOs;

namespace Features.Vehicles.Service;

public interface IVehicleService
{
  Task<IReadOnlyList<VehicleResponse>> GetAllAsync(
    string ownerId,
    CancellationToken cancellationToken
  );

  Task<Result<VehicleResponse>> GetByIdAsync(
    int id,
    string ownerId,
    CancellationToken cancellationToken
  );

  Task<Result<VehicleResponse>> CreateAsync(
    CreateVehicleRequest request,
    string ownerId,
    CancellationToken cancellationToken
  );

  Task<Result<VehicleResponse>> UpdateAsync(
    int id,
    UpdateVehicleRequest request,
    string ownerId,
    CancellationToken cancellationToken
  );

  Task<Result> DeleteAsync(int id, string ownerId, CancellationToken cancellationToken);
}
