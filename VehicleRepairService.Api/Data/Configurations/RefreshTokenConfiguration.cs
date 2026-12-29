using Entities;
using Microsoft.AspNetCore.Routing.Template;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Data.Configurations;

public sealed class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
{
  public void Configure(EntityTypeBuilder<RefreshToken> builder)
  {
    builder.HasKey(rt => rt.Id);

    builder.Property(rt => rt.UserId).IsRequired();

    builder.Property(rt => rt.TokenHash).HasMaxLength(256).IsRequired();

    builder.Property(rt => rt.CreatedAt).IsRequired();

    builder.Property(rt => rt.ExpiresAt).IsRequired();

    builder.HasIndex(rt => rt.TokenHash).IsUnique();

    builder
      .HasOne(rt => rt.User)
      .WithMany()
      .HasForeignKey(rt => rt.UserId)
      .OnDelete(DeleteBehavior.Cascade);

    builder
      .HasOne(rt => rt.ReplacedByToken)
      .WithMany(rt => rt.ReplacedTokens)
      .HasForeignKey(rt => rt.ReplacedByTokenId)
      .OnDelete(DeleteBehavior.Restrict);
  }
}
