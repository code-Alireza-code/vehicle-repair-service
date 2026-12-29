using Common;
using Entities;
using Features.Auth.Repository;
using Infrastructure.Authentication;
using Microsoft.Extensions.Options;

namespace Features.Auth;

public sealed class RefreshTokenManager(
  IRefreshTokenService refreshTokenService,
  IRefreshTokenRepository refreshTokenRepository,
  IOptions<JwtOptions> jwtOptions
) : IRefreshTokenManager
{
  public async Task<Result<RefreshTokenCreationResult>> CreateAsync(
    string userId,
    CancellationToken cancellationToken
  )
  {
    var creation = await CreateTokenAsync(userId, cancellationToken);

    await refreshTokenRepository.SaveChangesAsync(cancellationToken);

    return Result<RefreshTokenCreationResult>.Success(creation);
  }

  public async Task<Result<RefreshTokenRotationResult>> RotateAsync(
    string token,
    CancellationToken cancellationToken
  )
  {
    var tokenHash = refreshTokenService.HashToken(token);

    var existingToken = await refreshTokenRepository.GetByTokenHashAsync(
      tokenHash,
      cancellationToken
    );

    if (
      existingToken is null
      || existingToken.RevokedAt.HasValue
      || existingToken.ExpiresAt <= DateTime.UtcNow
    )
    {
      return Result<RefreshTokenRotationResult>.Failure(
        new Error(AuthErrorCodes.InvalidRefreshToken, "The refresh token is invalid or expired.")
      );
    }

    var creation = await CreateTokenAsync(existingToken.UserId, cancellationToken);

    existingToken.RevokedAt = DateTime.UtcNow;
    existingToken.ReplacedByToken = creation.Entity;

    await refreshTokenRepository.SaveChangesAsync(cancellationToken);

    return Result<RefreshTokenRotationResult>.Success(
      new RefreshTokenRotationResult(creation.Token, existingToken.UserId)
    );
  }

  private async Task<RefreshTokenCreationResult> CreateTokenAsync(
    string userId,
    CancellationToken cancellationToken
  )
  {
    var generatedToken = refreshTokenService.GenerateToken();

    var now = DateTime.UtcNow;

    var refreshToken = new RefreshToken
    {
      UserId = userId,
      TokenHash = generatedToken.TokenHash,
      CreatedAt = now,
      ExpiresAt = now.AddDays(jwtOptions.Value.RefreshTokenExpirationDays),
    };

    await refreshTokenRepository.AddAsync(refreshToken, cancellationToken);

    return new RefreshTokenCreationResult(generatedToken.Token, refreshToken);
  }

  public async Task RevokeAsync(string token, CancellationToken cancellationToken)
  {
    var tokenHash = refreshTokenService.HashToken(token);

    var existingToken = await refreshTokenRepository.GetByTokenHashAsync(
      tokenHash,
      cancellationToken
    );

    if (existingToken is null || existingToken.RevokedAt.HasValue)
      return;

    existingToken.RevokedAt = DateTime.UtcNow;

    await refreshTokenRepository.SaveChangesAsync(cancellationToken);
  }
}
