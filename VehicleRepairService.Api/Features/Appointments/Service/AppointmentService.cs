using Common;
using Data;
using Entities;
using Features.Appointments.DTOs;
using Microsoft.EntityFrameworkCore;

namespace Features.Appointments.Service;

public sealed class AppointmentService(ApplicationDbContext dbContext) : IAppointmentService
{
  private static AppointmentResponse MapAppointmentResponse(Appointment appointment)
  {
    return new AppointmentResponse(
      appointment.Id,
      appointment.VehicleId,
      appointment.Vehicle.VehicleModel.Name,
      appointment.Vehicle.Year,
      appointment.Vehicle.LicensePlateFirstPart,
      appointment.Vehicle.LicensePlateLetter,
      appointment.Vehicle.LicensePlateSecondPart,
      appointment.Vehicle.LicensePlateRegionCode,
      appointment.ServiceId,
      appointment.Service.Name,
      appointment.AppointmentDateTime,
      appointment.Status.ToString(),
      appointment.PriceSnapshot,
      appointment.Notes,
      appointment.CreatedAt
    );
  }

  public async Task<IReadOnlyList<AppointmentResponse>> GetAllAsync(
    string customerId,
    CancellationToken cancellationToken
  )
  {
    return await dbContext
      .Appointments.AsNoTracking()
      .Where(a => a.CustomerId == customerId)
      .Include(a => a.Vehicle)
        .ThenInclude(v => v.VehicleModel)
      .Include(a => a.Service)
      .OrderByDescending(a => a.CreatedAt)
      .Select(a => MapAppointmentResponse(a))
      .ToListAsync(cancellationToken);
  }

  public async Task<Result<AppointmentResponse>> GetByIdAsync(
    int id,
    string customerId,
    CancellationToken cancellationToken
  )
  {
    var response = await dbContext
      .Appointments.AsNoTracking()
      .Where(a => a.Id == id && a.CustomerId == customerId)
      .Include(a => a.Vehicle)
        .ThenInclude(v => v.VehicleModel)
      .Include(a => a.Service)
      .Select(a => MapAppointmentResponse(a))
      .SingleOrDefaultAsync(cancellationToken);

    if (response is null)
    {
      return Result<AppointmentResponse>.Failure(
        new Error(AppointmentErrorCodes.NotFound, "appointment not found.")
      );
    }

    return Result<AppointmentResponse>.Success(response);
  }

  public async Task<Result<AppointmentResponse>> CreateAsync(
    CreateAppointmentRequest request,
    string customerId,
    CancellationToken cancellationToken
  )
  {
    var vehicle = await dbContext.Vehicles.FirstOrDefaultAsync(
      v => v.Id == request.VehicleId && v.OwnerId == customerId,
      cancellationToken
    );

    if (vehicle is null)
    {
      return Result<AppointmentResponse>.Failure(
        new Error(AppointmentErrorCodes.VehicleNotFound, "Vehicle not found.")
      );
    }

    var service = await dbContext.Services.FirstOrDefaultAsync(
      s => s.Id == request.ServiceId && s.IsActive,
      cancellationToken
    );

    if (service is null)
    {
      return Result<AppointmentResponse>.Failure(
        new Error(AppointmentErrorCodes.InvalidService, "Service not found or inactive.")
      );
    }

    var appointmentDateTimeUtc = request.AppointmentDateTime.UtcDateTime;

    if (appointmentDateTimeUtc <= DateTime.UtcNow)
    {
      return Result<AppointmentResponse>.Failure(
        new Error(
          AppointmentErrorCodes.InvalidAppointmentDate,
          "Appointment date must be in the future."
        )
      );
    }

    // prevent having to more than one active appointment at time
    var hasActiveAppointment = await dbContext.Appointments.AnyAsync(
      a =>
        a.VehicleId == vehicle.Id
        && (a.Status == AppointmentStatus.Pending || a.Status == AppointmentStatus.Confirmed),
      cancellationToken
    );

    if (hasActiveAppointment)
    {
      return Result<AppointmentResponse>.Failure(
        new Error(
          AppointmentErrorCodes.VehicleHasActiveAppointment,
          "vehicle already has an active appointment."
        )
      );
    }

    var appointment = new Appointment
    {
      CustomerId = customerId,
      VehicleId = vehicle.Id,
      ServiceId = service.Id,
      AppointmentDateTime = appointmentDateTimeUtc,
      Status = AppointmentStatus.Pending,
      PriceSnapshot = service.Price,
      Notes = request.Notes?.Trim(),
      CreatedAt = DateTime.UtcNow,
    };

    dbContext.Appointments.Add(appointment);

    await dbContext.SaveChangesAsync(cancellationToken);

    var createdAppointment = await dbContext
      .Appointments.AsNoTracking()
      .Include(a => a.Vehicle)
        .ThenInclude(v => v.VehicleModel)
      .Include(a => a.Service)
      .SingleAsync(a => a.Id == appointment.Id, cancellationToken);

    return Result<AppointmentResponse>.Success(MapAppointmentResponse(createdAppointment));
  }

  public async Task<Result> CancelAsync(
    int id,
    string customerId,
    CancellationToken cancellationToken
  )
  {
    var appointment = await dbContext.Appointments.FirstOrDefaultAsync(
      a => a.Id == id && a.CustomerId == customerId,
      cancellationToken
    );

    if (appointment is null)
    {
      return Result.Failure(new Error(AppointmentErrorCodes.NotFound, "appointment not found."));
    }

    if (appointment.Status is not AppointmentStatus.Pending and not AppointmentStatus.Confirmed)
    {
      return Result.Failure(
        new Error(
          AppointmentErrorCodes.CannotCancelAppointment,
          "this appointment cannot be cancelled."
        )
      );
    }

    appointment.Status = AppointmentStatus.Cancelled;

    await dbContext.SaveChangesAsync(cancellationToken);

    return Result.Success();
  }

  public async Task<IReadOnlyList<AdminAppointmentResponse>> GetAllForAdminAsync(
    CancellationToken cancellationToken
  )
  {
    return await (
      from appointment in dbContext.Appointments.AsNoTracking()
      join customer in dbContext.Users.AsNoTracking() on appointment.CustomerId equals customer.Id
      orderby appointment.CreatedAt descending
      select new AdminAppointmentResponse(
        appointment.Id,
        appointment.CustomerId,
        customer.UserName!,
        appointment.VehicleId,
        appointment.Vehicle.VehicleModel.Name,
        appointment.Vehicle.Year,
        appointment.Vehicle.LicensePlateFirstPart,
        appointment.Vehicle.LicensePlateLetter,
        appointment.Vehicle.LicensePlateSecondPart,
        appointment.Vehicle.LicensePlateRegionCode,
        appointment.ServiceId,
        appointment.Service.Name,
        appointment.AppointmentDateTime,
        appointment.Status.ToString(),
        appointment.PriceSnapshot,
        appointment.Notes,
        appointment.CreatedAt
      )
    ).ToListAsync(cancellationToken);
  }

  public async Task<Result<AdminAppointmentResponse>> GetByIdForAdminAsync(
    int id,
    CancellationToken cancellationToken
  )
  {
    var response = await (
      from appointment in dbContext.Appointments.AsNoTracking()
      join customer in dbContext.Users.AsNoTracking() on appointment.CustomerId equals customer.Id
      where appointment.Id == id
      select new AdminAppointmentResponse(
        appointment.Id,
        appointment.CustomerId,
        customer.UserName!,
        appointment.VehicleId,
        appointment.Vehicle.VehicleModel.Name,
        appointment.Vehicle.Year,
        appointment.Vehicle.LicensePlateFirstPart,
        appointment.Vehicle.LicensePlateLetter,
        appointment.Vehicle.LicensePlateSecondPart,
        appointment.Vehicle.LicensePlateRegionCode,
        appointment.ServiceId,
        appointment.Service.Name,
        appointment.AppointmentDateTime,
        appointment.Status.ToString(),
        appointment.PriceSnapshot,
        appointment.Notes,
        appointment.CreatedAt
      )
    ).SingleOrDefaultAsync(cancellationToken);

    if (response is null)
    {
      return Result<AdminAppointmentResponse>.Failure(
        new Error(AppointmentErrorCodes.NotFound, "Appointment not found.")
      );
    }

    return Result<AdminAppointmentResponse>.Success(response);
  }

  public async Task<Result<AdminAppointmentResponse>> UpdateStatusAsync(
    int id,
    AppointmentStatus status,
    CancellationToken cancellationToken
  )
  {
    var appointment = await dbContext.Appointments.FirstOrDefaultAsync(
      a => a.Id == id,
      cancellationToken
    );

    if (appointment is null)
    {
      return Result<AdminAppointmentResponse>.Failure(
        new Error(AppointmentErrorCodes.NotFound, "Appointment not found.")
      );
    }

    var isValidTransition = appointment.Status switch
    {
      AppointmentStatus.Pending => status
        is AppointmentStatus.Confirmed
          or AppointmentStatus.Cancelled,

      AppointmentStatus.Confirmed => status
        is AppointmentStatus.Completed
          or AppointmentStatus.Cancelled,

      _ => false,
    };

    if (!isValidTransition)
    {
      return Result<AdminAppointmentResponse>.Failure(
        new Error(
          AppointmentErrorCodes.InvalidStatusTransition,
          "Invalid appointment status transition."
        )
      );
    }

    appointment.Status = status;

    await dbContext.SaveChangesAsync(cancellationToken);

    return await GetByIdForAdminAsync(id, cancellationToken);
  }

  public async Task<IReadOnlyList<AdminAppointmentResponse>> GetAllForCustomerAsync(
    string customerId,
    CancellationToken cancellationToken
  )
  {
    return await (
      from appointment in dbContext.Appointments.AsNoTracking()
      join customer in dbContext.Users.AsNoTracking() on appointment.CustomerId equals customer.Id
      where appointment.CustomerId == customerId
      orderby appointment.CreatedAt descending
      select new AdminAppointmentResponse(
        appointment.Id,
        appointment.CustomerId,
        customer.UserName!,
        appointment.VehicleId,
        appointment.Vehicle.VehicleModel.Name,
        appointment.Vehicle.Year,
        appointment.Vehicle.LicensePlateFirstPart,
        appointment.Vehicle.LicensePlateLetter,
        appointment.Vehicle.LicensePlateSecondPart,
        appointment.Vehicle.LicensePlateRegionCode,
        appointment.ServiceId,
        appointment.Service.Name,
        appointment.AppointmentDateTime,
        appointment.Status.ToString(),
        appointment.PriceSnapshot,
        appointment.Notes,
        appointment.CreatedAt
      )
    ).ToListAsync(cancellationToken);
  }
}
