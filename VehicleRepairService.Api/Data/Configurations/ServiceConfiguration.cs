using Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Data.Configurations;

public sealed class ServiceConfiguration : IEntityTypeConfiguration<Service>
{
  public void Configure(EntityTypeBuilder<Service> builder)
  {
    builder.HasKey(s => s.Id);

    builder.Property(s => s.Name).HasMaxLength(50).IsRequired();

    builder.Property(s => s.Description).HasMaxLength(500);

    builder.Property(s => s.Price).HasPrecision(18, 2).IsRequired();

    builder.Property(s => s.IsActive).IsRequired();
  }
}
