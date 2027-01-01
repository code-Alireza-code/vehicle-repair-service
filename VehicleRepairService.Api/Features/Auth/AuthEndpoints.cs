using System.Security.Claims;
using Common;
using Features.Auth.DTOs;
using Features.Auth.Service;
using Infrastructure.Authentication;
using Infrastructure.Security;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.JsonWebTokens;

namespace Features.Auth;

public static class AuthEndpoints
{
  public static IEndpointRouteBuilder MapAuthEndpoints(this IEndpointRouteBuilder endpoints)
  {
    var group = endpoints.MapGroup("/api/auth").WithTags("Auth");

    group.MapPost("/register", RegisterAsync);
    group.MapPost("/login", LoginAsync).RequireRateLimiting("Login");
    group.MapPost("/refresh", RefreshAsync).AddEndpointFilter<OriginValidationEndpointFilter>();
    group.MapPost("/logout", LogoutAsync).AddEndpointFilter<OriginValidationEndpointFilter>();
    group.MapGet("/me", GetCurrentUser).RequireAuthorization();

    return endpoints;
  }

  private static async Task<IResult> RegisterAsync(
    RegisterRequest request,
    HttpContext context,
    IAuthService authService,
    IOptions<JwtOptions> jwtOptions,
    CancellationToken cancellationToken
  )
  {
    var result = await authService.RegisterAsync(request, cancellationToken);

    if (!result.Succeeded)
    {
      return ErrorHttpMapper.ToHttpResult(result.Error!);
    }

    var session = result.Value!;

    RefreshTokenCookie.Set(
      context,
      session.RefreshToken,
      jwtOptions.Value.RefreshTokenExpirationDays
    );

    return Results.Created("/api/auth/me", session.Response);
  }

  private static async Task<IResult> LoginAsync(
    LoginRequest request,
    HttpContext context,
    IAuthService authService,
    IOptions<JwtOptions> jwtOptions,
    CancellationToken cancellationToken
  )
  {
    var result = await authService.LoginAsync(request, cancellationToken);

    if (!result.Succeeded)
    {
      return ErrorHttpMapper.ToHttpResult(result.Error!);
    }

    var session = result.Value!;

    RefreshTokenCookie.Set(
      context,
      session.RefreshToken,
      jwtOptions.Value.RefreshTokenExpirationDays
    );

    return Results.Ok(result.Value!.Response);
  }

  private static async Task<IResult> RefreshAsync(
    HttpContext context,
    IAuthService authService,
    IOptions<JwtOptions> jwtOptions,
    CancellationToken cancellationToken
  )
  {
    var refreshToken = RefreshTokenCookie.Get(context);

    if (string.IsNullOrEmpty(refreshToken))
    {
      RefreshTokenCookie.Clear(context);
      return Results.Unauthorized();
    }

    var result = await authService.RefreshAsync(refreshToken, cancellationToken);

    if (!result.Succeeded)
    {
      RefreshTokenCookie.Clear(context);
      return ErrorHttpMapper.ToHttpResult(result.Error!);
    }

    var session = result.Value!;

    RefreshTokenCookie.Set(
      context,
      session.RefreshToken,
      jwtOptions.Value.RefreshTokenExpirationDays
    );

    return Results.Ok(session.Response);
  }

  private static async Task<IResult> LogoutAsync(
    HttpContext context,
    IAuthService authService,
    CancellationToken cancellationToken
  )
  {
    var refreshToken = RefreshTokenCookie.Get(context);

    await authService.LogoutAsync(refreshToken, cancellationToken);

    RefreshTokenCookie.Clear(context);

    return Results.NoContent();
  }

  private static IResult GetCurrentUser(ClaimsPrincipal user)
  {
    var userId = user.FindFirst(JwtRegisteredClaimNames.Sub)?.Value;

    var username = user.FindFirst(JwtRegisteredClaimNames.UniqueName)?.Value;

    var role = user.FindFirst(ClaimTypes.Role)?.Value;

    if (userId is null || username is null || role is null)
      return Results.Unauthorized();

    return Results.Ok(new AuthUserResponse(userId, username, role));
  }
}
