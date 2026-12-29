namespace Infrastructure.Authentication;

public interface IRefreshTokenService
{
  public RefreshTokenResult GenerateToken();

  public string HashToken(string token);
}
