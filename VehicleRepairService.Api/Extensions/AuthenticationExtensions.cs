using Features.Auth;
using Features.Auth.Repository;
using Features.Auth.Service;
using Infrastructure.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

namespace Extensions;

public static class AuthenticationExtensions
{
  public static IServiceCollection AddAuthenticationConfiguration(
    this IServiceCollection services,
    IConfiguration configuration
  )
  {
    services
      .AddOptions<JwtOptions>()
      .Bind(configuration.GetSection(JwtOptions.SectionName))
      .Validate(
        options => !string.IsNullOrWhiteSpace(options.SecretKey),
        "JWT secret key is required."
      )
      .Validate(options => !string.IsNullOrWhiteSpace(options.Issuer), "JWT issuer is required.")
      .Validate(
        options => !string.IsNullOrWhiteSpace(options.Audience),
        "JWT audience is required."
      )
      .Validate(
        options => options.AccessTokenExpirationMinutes > 0,
        "JWT access token expiration must be greater than zero."
      )
      .Validate(
        options => options.RefreshTokenExpirationDays > 0,
        "Refresh token expiration must be greater than zero."
      )
      .Validate(
        options =>
        {
          try
          {
            // requires 256 bit key which is required for HMAC-SHA256
            return Convert.FromBase64String(options.SecretKey).Length >= 32;
          }
          catch (FormatException)
          {
            return false;
          }
        },
        "JWT secret key must be valid Base64 and contain at least 32 bytes."
      )
      .ValidateOnStart();

    services
      .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
      .AddJwtBearer(options =>
      {
        //# prevent ASP.NET Core mapping JWT claim names to .NET claim types.
        options.MapInboundClaims = false;

        var jwtSection = configuration.GetSection(JwtOptions.SectionName);

        var jwtOptions =
          jwtSection.Get<JwtOptions>()
          ?? throw new InvalidOperationException("JWT configuration is missing");

        options.TokenValidationParameters = new TokenValidationParameters
        {
          ValidateIssuer = true,
          ValidIssuer = jwtOptions.Issuer,

          ValidateAudience = true,
          ValidAudience = jwtOptions.Audience,

          ValidateLifetime = true,

          ValidateIssuerSigningKey = true,
          IssuerSigningKey = new SymmetricSecurityKey(
            Convert.FromBase64String(jwtOptions.SecretKey)
          ),

          ValidAlgorithms = [SecurityAlgorithms.HmacSha256],

          RoleClaimType = "role",

          ClockSkew = TimeSpan.Zero,
        };
      });

    services.AddAuthorization();
    services.AddScoped<IJwtTokenService, JwtTokenService>();
    services.AddScoped<IRefreshTokenService, RefreshTokenService>();
    services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
    services.AddScoped<IRefreshTokenManager, RefreshTokenManager>();
    services.AddScoped<IAuthService, AuthService>();

    return services;
  }
}
