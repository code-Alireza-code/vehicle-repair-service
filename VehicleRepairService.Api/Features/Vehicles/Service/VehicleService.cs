using Common;
using Data;
using Entities;
using Features.Vehicles.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Features.Vehicles.Service;

public sealed class VehicleService(ApplicationDbContext dbContext) : IVehicleService
{
  private static VehicleResponse MapVehicleResponse(Vehicle vehicle)
  {
    return new VehicleResponse(
      vehicle.Id,
      vehicle.VehicleModelId,
      vehicle.VehicleModel.Name,
      vehicle.Year,
      vehicle.LicensePlateFirstPart,
      vehicle.LicensePlateLetter,
      vehicle.LicensePlateSecondPart,
      vehicle.LicensePlateRegionCode
    );
  }

  // private static Task<bool> CheckExistenceByPlate(){}

  public async Task<IReadOnlyList<VehicleResponse>> GetAllAsync(
    string ownerId,
    CancellationToken cancellationToken
  )
  {
    return await dbContext
      .Vehicles.AsNoTracking()
      .Where(v => v.OwnerId == ownerId)
      .Include(v => v.VehicleModel)
      .Select(v => MapVehicleResponse(v))
      .ToListAsync(cancellationToken);
  }

  public async Task<Result<VehicleResponse>> GetByIdAsync(
    int id,
    string ownerId,
    CancellationToken cancellationToken
  )
  {
    var vehicle = await dbContext
      .Vehicles.AsNoTracking()
      .Where(v => v.Id == id && v.OwnerId == ownerId)
      .Select(v => MapVehicleResponse(v))
      .FirstOrDefaultAsync(cancellationToken);

    if (vehicle is null)
    {
      return Result<VehicleResponse>.Failure(
        new Error(VehicleErrorCodes.NotFound, "Vehicle with this Id not found!")
      );
    }

    return Result<VehicleResponse>.Success(vehicle);
  }

  public async Task<Result<VehicleResponse>> CreateAsync(
    CreateVehicleRequest request,
    string ownerId,
    CancellationToken cancellationToken
  )
  {
    var isValidModel = await dbContext.VehicleModels.AnyAsync(
      vm => vm.Id == request.VehicleModelId && vm.IsActive,
      cancellationToken
    );

    if (!isValidModel)
    {
      return Result<VehicleResponse>.Failure(
        new Error(VehicleErrorCodes.InvalidVehicleModel, "Invalid vehicle model !")
      );
    }

    var plateExists = await dbContext.Vehicles.AnyAsync(
      v =>
        v.LicensePlateFirstPart == request.LicensePlateFirstPart
        && v.LicensePlateLetter == request.LicensePlateLetter
        && v.LicensePlateFirstPart == request.LicensePlateFirstPart
        && v.LicensePlateRegionCode == request.LicensePlateRegionCode,
      cancellationToken
    );

    if (plateExists)
    {
      return Result<VehicleResponse>.Failure(
        new Error(
          VehicleErrorCodes.LicensePlateAlreadyExists,
          "a vehicle with this plate is already exists."
        )
      );
    }

    var vehicle = new Vehicle
    {
      OwnerId = ownerId,
      VehicleModelId = request.VehicleModelId,
      Year = request.Year,
      LicensePlateFirstPart = request.LicensePlateFirstPart,
      LicensePlateLetter = request.LicensePlateLetter,
      LicensePlateSecondPart = request.LicensePlateSecondPart,
      LicensePlateRegionCode = request.LicensePlateRegionCode,
    };

    dbContext.Vehicles.Add(vehicle);

    await dbContext.SaveChangesAsync(cancellationToken);

    var response = await dbContext
      .Vehicles.Include(v => v.VehicleModel)
      .AsNoTracking()
      .Where(v => v.Id == vehicle.Id)
      .Select(v => MapVehicleResponse(v))
      .SingleAsync(cancellationToken);

    return Result<VehicleResponse>.Success(response);
  }

  public async Task<Result<VehicleResponse>> UpdateAsync(
    int id,
    UpdateVehicleRequest request,
    string ownerId,
    CancellationToken cancellationToken
  )
  {
    var vehicle = await dbContext.Vehicles.FirstOrDefaultAsync(
      v => v.Id == id && v.OwnerId == ownerId,
      cancellationToken
    );

    if (vehicle is null)
      return Result<VehicleResponse>.Failure(
        new Error(VehicleErrorCodes.NotFound, "vehicle not found.")
      );

    var vehicleModel = await dbContext.VehicleModels.FirstOrDefaultAsync(
      vm => vm.Id == request.VehicleModelId,
      cancellationToken
    );

    if (vehicleModel is null)
    {
      return Result<VehicleResponse>.Failure(
        new Error(VehicleErrorCodes.InvalidVehicleModel, "vehicle model is invalid")
      );
    }

    var plateExists = await dbContext.Vehicles.AnyAsync(
      v =>
        v.Id != id
        && v.LicensePlateFirstPart == request.LicensePlateFirstPart
        && v.LicensePlateLetter == request.LicensePlateLetter
        && v.LicensePlateSecondPart == request.LicensePlateSecondPart
        && v.LicensePlateRegionCode == request.LicensePlateRegionCode,
      cancellationToken
    );
    if (plateExists)
    {
      return Result<VehicleResponse>.Failure(
        new Error(
          VehicleErrorCodes.LicensePlateAlreadyExists,
          "a vehicle with this plate is already exists."
        )
      );
    }

    vehicle.VehicleModel = vehicleModel;
    vehicle.Year = request.Year;
    vehicle.LicensePlateFirstPart = request.LicensePlateFirstPart;
    vehicle.LicensePlateLetter = request.LicensePlateLetter;
    vehicle.LicensePlateSecondPart = request.LicensePlateSecondPart;
    vehicle.LicensePlateRegionCode = request.LicensePlateRegionCode;

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result<VehicleResponse>.Success(MapVehicleResponse(vehicle));
  }

  public async Task<Result> DeleteAsync(int id, string ownerId, CancellationToken cancellationToken)
  {
    var vehicle = await dbContext.Vehicles.FirstOrDefaultAsync(
      v => v.Id == id && v.OwnerId == ownerId,
      cancellationToken
    );

    if (vehicle is null)
      return Result.Failure(new Error(VehicleErrorCodes.NotFound, "vehicle not found."));

    var hasActiveAppointments = await dbContext.Appointments.AnyAsync(
      a =>
        a.VehicleId == id
        && (a.Status == AppointmentStatus.Pending || a.Status == AppointmentStatus.Confirmed),
      cancellationToken
    );

    if (hasActiveAppointments)
      return Result.Failure(
        new Error(VehicleErrorCodes.HasActiveAppointments, "this vehicle has active appointments.")
      );

    dbContext.Vehicles.Remove(vehicle);

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result.Success();
  }
}
