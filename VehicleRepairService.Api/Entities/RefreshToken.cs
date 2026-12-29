namespace Entities;

public sealed class RefreshToken
{
  public int Id { get; set; }

  public string UserId { get; set; } = string.Empty;

  public string TokenHash { get; set; } = string.Empty;

  public DateTime CreatedAt { get; set; }

  public DateTime ExpiresAt { get; set; }

  public DateTime? RevokedAt { get; set; }

  public int? ReplacedByTokenId { get; set; }

  public ApplicationUser User { get; set; } = null!;

  public RefreshToken? ReplacedByToken { get; set; }

  public ICollection<RefreshToken> ReplacedTokens { get; set; } = [];
}
