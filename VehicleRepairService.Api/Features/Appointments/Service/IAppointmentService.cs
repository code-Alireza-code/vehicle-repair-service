using Common;
using Entities;
using Features.Appointments.DTOs;

namespace Features.Appointments.Service;

public interface IAppointmentService
{
  // Customer :
  Task<Result<AppointmentResponse>> CreateAsync(
    CreateAppointmentRequest request,
    string customerId,
    CancellationToken cancellationToken
  );

  Task<IReadOnlyList<AppointmentResponse>> GetAllAsync(
    string customerId,
    CancellationToken cancellationToken
  );

  Task<Result<AppointmentResponse>> GetByIdAsync(
    int id,
    string customerId,
    CancellationToken cancellationToken
  );

  Task<Result> CancelAsync(int id, string customerId, CancellationToken cancellationToken);

  // Admin
  Task<IReadOnlyList<AdminAppointmentResponse>> GetAllForAdminAsync(
    CancellationToken cancellationToken
  );

  Task<Result<AdminAppointmentResponse>> GetByIdForAdminAsync(
    int id,
    CancellationToken cancellationToken
  );

  Task<Result<AdminAppointmentResponse>> UpdateStatusAsync(
    int id,
    AppointmentStatus status,
    CancellationToken cancellationToken
  );

  Task<IReadOnlyList<AdminAppointmentResponse>> GetAllForCustomerAsync(
    string customerId,
    CancellationToken cancellationToken
  );
}
