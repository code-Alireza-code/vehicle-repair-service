using Data;
using Entities;
using Microsoft.EntityFrameworkCore;

namespace Features.Auth.Repository;

public sealed class RefreshTokenRepository(ApplicationDbContext dbContext) : IRefreshTokenRepository
{
  public Task<RefreshToken?> GetByTokenHashAsync(
    string tokenHash,
    CancellationToken cancellationToken
  )
  {
    return dbContext.RefreshTokens.FirstOrDefaultAsync(
      rt => rt.TokenHash == tokenHash,
      cancellationToken
    );
  }

  public async Task AddAsync(RefreshToken refreshToken, CancellationToken cancellationToken)
  {
    await dbContext.AddAsync(refreshToken, cancellationToken);
  }

  public async Task SaveChangesAsync(CancellationToken cancellationToken)
  {
    await dbContext.SaveChangesAsync(cancellationToken);
  }
}
