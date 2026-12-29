using Common;
using Data;
using Entities;
using Features.VehicleModels.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Features.VehicleModels.Service;

public sealed class VehicleModelService(ApplicationDbContext dbContext) : IVehicleModelService
{
  public async Task<IReadOnlyList<VehicleModelResponse>> GetAllAsync(
    CancellationToken cancellationToken
  )
  {
    return await dbContext
      .VehicleModels.AsNoTracking()
      .Select(vm => new VehicleModelResponse(vm.Id, vm.Name, vm.IsActive))
      .ToListAsync(cancellationToken);
  }

  public async Task<Result<VehicleModelResponse>> GetByIdAsync(
    int id,
    CancellationToken cancellationToken
  )
  {
    var vehicleModel = await dbContext
      .VehicleModels.AsNoTracking()
      .Where(vm => vm.Id == id)
      .Select(vm => new VehicleModelResponse(vm.Id, vm.Name, vm.IsActive))
      .FirstOrDefaultAsync(cancellationToken);

    if (vehicleModel is null)
    {
      return Result<VehicleModelResponse>.Failure(
        new Error(VehicleModelErrorCodes.NotFound, "Vehicle model not found.")
      );
    }

    return Result<VehicleModelResponse>.Success(vehicleModel);
  }

  public async Task<Result<VehicleModelResponse>> CreateAsync(
    CreateVehicleModelRequest request,
    CancellationToken cancellationToken
  )
  {
    var name = request.Name.Trim();

    var alreadyExists = await dbContext.VehicleModels.AnyAsync(
      vm => vm.Name == name,
      cancellationToken
    );

    if (alreadyExists)
    {
      return Result<VehicleModelResponse>.Failure(
        new Error(
          VehicleModelErrorCodes.NameAlreadyExists,
          "A vehicle model with this name already exists."
        )
      );
    }

    var vehicleModel = new VehicleModel { Name = request.Name, IsActive = true };

    await dbContext.VehicleModels.AddAsync(vehicleModel, cancellationToken);
    await dbContext.SaveChangesAsync(cancellationToken);

    return Result<VehicleModelResponse>.Success(
      new VehicleModelResponse(vehicleModel.Id, vehicleModel.Name, vehicleModel.IsActive)
    );
  }

  public async Task<Result<VehicleModelResponse>> UpdateAsync(
    int id,
    UpdateVehicleModelRequest request,
    CancellationToken cancellationToken
  )
  {
    var vehicleModel = await dbContext.VehicleModels.FirstOrDefaultAsync(
      vm => vm.Id == id,
      cancellationToken
    );

    if (vehicleModel is null)
    {
      return Result<VehicleModelResponse>.Failure(
        new Error(VehicleModelErrorCodes.NotFound, "Vehicle model was not found.")
      );
    }

    var name = request.Name.Trim();

    var alreadyExists = await dbContext.VehicleModels.AnyAsync(
      vm => vm.Id != id && vm.Name == name,
      cancellationToken
    );

    if (alreadyExists)
    {
      return Result<VehicleModelResponse>.Failure(
        new Error(
          VehicleModelErrorCodes.NameAlreadyExists,
          "A vehicle model with this name already exists."
        )
      );
    }

    vehicleModel.Name = request.Name;
    vehicleModel.IsActive = request.IsActive;

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result<VehicleModelResponse>.Success(
      new VehicleModelResponse(vehicleModel.Id, vehicleModel.Name, vehicleModel.IsActive)
    );
  }

  public async Task<Result> DeactivateAsync(int id, CancellationToken cancellationToken)
  {
    var vehicleModel = await dbContext.VehicleModels.FirstOrDefaultAsync(
      vm => vm.Id == id,
      cancellationToken
    );

    if (vehicleModel is null)
    {
      return Result.Failure(
        new Error(VehicleModelErrorCodes.NotFound, "Vehicle model was not found.")
      );
    }

    vehicleModel.IsActive = false;

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result.Success();
  }
}
