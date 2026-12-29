using System.Diagnostics.SymbolStore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Infrastructure.Authentication;

public sealed class JwtTokenService(
  UserManager<ApplicationUser> userManager,
  IOptions<JwtOptions> jwtOptions
) : IJwtTokenService
{
  private readonly JwtOptions _jwtOptions = jwtOptions.Value;

  public async Task<TokenResponse> GenerateAccessTokenAsync(ApplicationUser user)
  {
    var roles = await userManager.GetRolesAsync(user);

    var claims = new List<Claim>
    {
      new(JwtRegisteredClaimNames.Sub, user.Id),
      new(JwtRegisteredClaimNames.UniqueName, user.UserName!),
      new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
    };

    claims.AddRange(roles.Select(role => new Claim("role", role)));

    var key = new SymmetricSecurityKey(Convert.FromBase64String(_jwtOptions.SecretKey));

    var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    var expiresAt = DateTime.UtcNow.AddMinutes(_jwtOptions.AccessTokenExpirationMinutes);

    var token = new JwtSecurityToken(
      issuer: _jwtOptions.Issuer,
      audience: _jwtOptions.Audience,
      claims: claims,
      expires: expiresAt,
      signingCredentials: credentials
    );

    return new TokenResponse(new JwtSecurityTokenHandler().WriteToken(token), expiresAt);
  }
}
