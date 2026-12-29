namespace Infrastructure.Authentication;

public sealed record RefreshTokenResult(string Token, string TokenHash);

// token => send to browser as HttpOnly cookie
// tokenHash => save to DB