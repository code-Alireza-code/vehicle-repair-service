using Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Data.Configurations;

public sealed class VehicleConfiguration : IEntityTypeConfiguration<Vehicle>
{
  public void Configure(EntityTypeBuilder<Vehicle> builder)
  {
    builder.HasKey(v => v.Id);

    builder.Property(v => v.OwnerId).IsRequired();

    builder.Property(v => v.LicensePlateFirstPart).HasColumnType("char(2)").IsRequired();

    builder.Property(v => v.LicensePlateLetter).HasMaxLength(1).IsRequired();

    builder.Property(v => v.LicensePlateSecondPart).HasColumnType("char(3)").IsRequired();

    builder.Property(v => v.LicensePlateRegionCode).HasColumnType("char(2)").IsRequired();

    builder
      .HasIndex(v => new
      {
        v.LicensePlateFirstPart,
        v.LicensePlateLetter,
        v.LicensePlateSecondPart,
        v.LicensePlateRegionCode,
      })
      .IsUnique();

    builder
      .HasOne(v => v.Owner)
      .WithMany()
      .HasForeignKey(v => v.OwnerId)
      .OnDelete(DeleteBehavior.Restrict);

    builder
      .HasOne(v => v.VehicleModel)
      .WithMany()
      .HasForeignKey(v => v.VehicleModelId)
      .OnDelete(DeleteBehavior.Restrict);
  }
}
