namespace Infrastructure.Authentication;

public sealed record TokenResponse(string AccessToken, DateTime ExpiresAt);
