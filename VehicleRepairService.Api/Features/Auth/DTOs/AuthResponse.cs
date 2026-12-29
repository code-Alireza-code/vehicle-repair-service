namespace Features.Auth.DTOs;

public sealed record AuthResponse(string AccessToken, DateTime ExpiresAt, AuthUserResponse User);
