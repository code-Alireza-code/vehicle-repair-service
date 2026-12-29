using Entities;

namespace Infrastructure.Authentication;

public interface IJwtTokenService
{
  Task<TokenResponse> GenerateAccessTokenAsync(ApplicationUser user);

  
}
