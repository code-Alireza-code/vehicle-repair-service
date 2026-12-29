using Features.Auth.DTOs;

namespace Features.Auth;

public sealed record AuthSession(AuthResponse Response, string RefreshToken);
