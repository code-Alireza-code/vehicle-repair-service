using Common;
using Features.Auth.DTOs;

namespace Features.Auth.Service;

public interface IAuthService
{
  Task<Result<AuthSession>> RegisterAsync(
    RegisterRequest request,
    CancellationToken cancellationToken
  );

  Task<Result<AuthSession>> LoginAsync(LoginRequest request, CancellationToken cancellationToken);

  Task<Result<AuthSession>> RefreshAsync(string refreshToken, CancellationToken cancellationToken);

  Task LogoutAsync(string? refreshToken, CancellationToken cancellationToken);
}
