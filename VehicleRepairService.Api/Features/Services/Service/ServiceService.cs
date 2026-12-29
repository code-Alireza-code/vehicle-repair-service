using Common;
using Data;
using Features.Services.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Features.Services.Service;

public sealed class ServiceService(ApplicationDbContext dbContext) : IServiceService
{
  private static ServiceResponse MapServiceResponse(Entities.Service service)
  {
    return new ServiceResponse(
      service.Id,
      service.Name,
      service.Description,
      service.Price,
      service.IsActive
    );
  }

  public async Task<IReadOnlyList<ServiceResponse>> GetAllAsync(CancellationToken cancellationToken)
  {
    return await dbContext
      .Services.AsNoTracking()
      .Select(s => MapServiceResponse(s))
      .ToListAsync(cancellationToken);
  }

  public async Task<Result<ServiceResponse>> GetByIdAsync(
    int id,
    CancellationToken cancellationToken
  )
  {
    var service = await dbContext
      .Services.AsNoTracking()
      .Where(s => s.Id == id)
      .Select(s => MapServiceResponse(s))
      .FirstOrDefaultAsync(cancellationToken);

    if (service is null)
      return Result<ServiceResponse>.Failure(
        new Error(ServiceErrorCodes.NotFound, "service not found.")
      );

    return Result<ServiceResponse>.Success(service);
  }

  public async Task<Result<ServiceResponse>> CreateAsync(
    CreateServiceRequest request,
    CancellationToken cancellationToken
  )
  {
    var name = request.Name.Trim();

    var nameExists = await dbContext.Services.AnyAsync(s => s.Name == name, cancellationToken);

    if (nameExists)
      return Result<ServiceResponse>.Failure(
        new Error(ServiceErrorCodes.NameAlreadyExists, "service with this name already exists.")
      );

    var service = new Entities.Service
    {
      Name = name,
      Description = request.Description?.Trim(),
      Price = request.Price,
      IsActive = true,
    };

    dbContext.Services.Add(service);

    await dbContext.SaveChangesAsync(cancellationToken);

    var response = MapServiceResponse(service);

    return Result<ServiceResponse>.Success(response);
  }

  public async Task<Result<ServiceResponse>> UpdateAsync(
    int id,
    UpdateServiceRequest request,
    CancellationToken cancellationToken
  )
  {
    var service = await dbContext.Services.FirstOrDefaultAsync(s => s.Id == id, cancellationToken);

    if (service is null)
      return Result<ServiceResponse>.Failure(
        new Error(ServiceErrorCodes.NotFound, "service not found.")
      );

    var name = request.Name.Trim();

    var nameExists = await dbContext.Services.AnyAsync(
      s => s.Id != id && s.Name == name,
      cancellationToken
    );

    if (nameExists)
      return Result<ServiceResponse>.Failure(
        new Error(ServiceErrorCodes.NameAlreadyExists, "service with this name already exists.")
      );

    service.Name = name;
    service.Description = request.Description?.Trim();
    service.Price = request.Price;
    service.IsActive = request.IsActive;

    await dbContext.SaveChangesAsync(cancellationToken);

    var response = MapServiceResponse(service);

    return Result<ServiceResponse>.Success(response);
  }

  public async Task<Result> DeactivateAsync(int id, CancellationToken cancellationToken)
  {
    var service = await dbContext.Services.FirstOrDefaultAsync(s => s.Id == id, cancellationToken);

    if (service is null)
      return Result.Failure(new Error(ServiceErrorCodes.NotFound, "service not found."));

    service.IsActive = false;

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result.Success();
  }
}
