using Common;

namespace Features.Auth;

public interface IRefreshTokenManager
{
  Task<Result<RefreshTokenCreationResult>> CreateAsync(
    string userId,
    CancellationToken cancellationToken
  );

  Task<Result<RefreshTokenRotationResult>> RotateAsync(
    string token,
    CancellationToken cancellationToken
  );

  Task RevokeAsync(string token, CancellationToken cancellationToken);
}
