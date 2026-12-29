using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.WebUtilities;

namespace Infrastructure.Authentication;

public sealed class RefreshTokenService : IRefreshTokenService
{
  public RefreshTokenResult GenerateToken()
  {
    var randomBytes = RandomNumberGenerator.GetBytes(64);

    // Convert the random bytes into a URL-safe string suitable for an HTTP cookie.
    var token = WebEncoders.Base64UrlEncode(randomBytes);

    var tokenHash = HashToken(token);

    return new RefreshTokenResult(token, tokenHash);
  }

  public string HashToken(string token)
  {
    var tokenBytes = Encoding.UTF8.GetBytes(token);

    var hashBytes = SHA256.HashData(tokenBytes);

    return WebEncoders.Base64UrlEncode(hashBytes);
  }
}
