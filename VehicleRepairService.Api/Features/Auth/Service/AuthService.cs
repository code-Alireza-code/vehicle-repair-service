using Common;
using Data;
using Entities;
using Features.Auth.DTOs;
using Infrastructure.Authentication;
using Microsoft.AspNetCore.Identity;

namespace Features.Auth.Service;

public sealed class AuthService(
  ApplicationDbContext dbContext,
  UserManager<ApplicationUser> userManager,
  IJwtTokenService jwtTokenService,
  IRefreshTokenManager refreshTokenManager
) : IAuthService
{
  public async Task<Result<AuthSession>> RegisterAsync(
    RegisterRequest request,
    CancellationToken cancellationToken
  )
  {
    await using var transaction = await dbContext.Database.BeginTransactionAsync(cancellationToken);

    var existingUser = await userManager.FindByNameAsync(request.Username);

    if (existingUser is not null)
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.UsernameAlreadyExists, "this username is already taken")
      );
    }

    var user = new ApplicationUser { UserName = request.Username };

    var createResult = await userManager.CreateAsync(user, request.Password);

    if (!createResult.Succeeded)
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.RegistrationFailed, "Registration could not be completed")
      );
    }

    var roleResult = await userManager.AddToRoleAsync(user, "Customer");

    if (!roleResult.Succeeded)
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.RegistrationFailed, "Registration could not be completed")
      );
    }

    var accessToken = await jwtTokenService.GenerateAccessTokenAsync(user);

    var refreshTokenResult = await refreshTokenManager.CreateAsync(user.Id, cancellationToken);

    if (!refreshTokenResult.Succeeded)
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.RegistrationFailed, "Registration could not be completed")
      );
    }

    var refreshToken = refreshTokenResult.Value!;

    var response = new AuthResponse(
      accessToken.AccessToken,
      accessToken.ExpiresAt,
      new AuthUserResponse(user.Id, user.UserName, "Customer")
    );

    await transaction.CommitAsync(cancellationToken);

    return Result<AuthSession>.Success(new AuthSession(response, refreshToken.Token));
  }

  public async Task<Result<AuthSession>> LoginAsync(
    LoginRequest request,
    CancellationToken cancellationToken
  )
  {
    var user = await userManager.FindByNameAsync(request.Username);

    if (user is null || !await userManager.CheckPasswordAsync(user, request.Password))
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.InvalidCredentials, "invalid username or password")
      );
    }

    var roles = await userManager.GetRolesAsync(user);

    var role =
      roles.FirstOrDefault()
      ?? throw new InvalidOperationException("the user does not have an assigned role");

    var accessToken = await jwtTokenService.GenerateAccessTokenAsync(user);

    var refreshTokenResult = await refreshTokenManager.CreateAsync(user.Id, cancellationToken);

    if (!refreshTokenResult.Succeeded)
    {
      return Result<AuthSession>.Failure(refreshTokenResult.Error!);
    }

    var refreshToken = refreshTokenResult.Value!;

    var response = new AuthResponse(
      accessToken.AccessToken,
      accessToken.ExpiresAt,
      new AuthUserResponse(user.Id, user.UserName!, role)
    );

    return Result<AuthSession>.Success(new AuthSession(response, refreshToken.Token));
  }

  public async Task<Result<AuthSession>> RefreshAsync(
    string refreshToken,
    CancellationToken cancellationToken
  )
  {
    var rotationResult = await refreshTokenManager.RotateAsync(refreshToken, cancellationToken);

    if (!rotationResult.Succeeded)
    {
      return Result<AuthSession>.Failure(rotationResult.Error!);
    }

    var rotation = rotationResult.Value!;

    var user = await userManager.FindByIdAsync(rotation.UserId);

    if (user is null)
    {
      return Result<AuthSession>.Failure(
        new Error(AuthErrorCodes.InvalidRefreshToken, "Invalid or expired refresh token.")
      );
    }

    var roles = await userManager.GetRolesAsync(user);

    var role =
      roles.FirstOrDefault()
      ?? throw new InvalidOperationException("The user does not have an assigned role.");

    var accessToken = await jwtTokenService.GenerateAccessTokenAsync(user);

    var response = new AuthResponse(
      accessToken.AccessToken,
      accessToken.ExpiresAt,
      new AuthUserResponse(user.Id, user.UserName!, role)
    );

    return Result<AuthSession>.Success(new AuthSession(response, rotation.NewToken));
  }

  public async Task LogoutAsync(string? refreshToken, CancellationToken cancellationToken)
  {
    if (string.IsNullOrEmpty(refreshToken))
      return;

    await refreshTokenManager.RevokeAsync(refreshToken, cancellationToken);
  }
}
