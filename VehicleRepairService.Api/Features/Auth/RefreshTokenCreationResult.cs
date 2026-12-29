using Entities;

namespace Features.Auth;

public sealed record RefreshTokenCreationResult(string Token, RefreshToken Entity);
