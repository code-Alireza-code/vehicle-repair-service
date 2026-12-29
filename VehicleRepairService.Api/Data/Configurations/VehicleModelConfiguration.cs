using Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Data.Configurations;

public sealed class VehicleModelConfiguration : IEntityTypeConfiguration<VehicleModel>
{
  public void Configure(EntityTypeBuilder<VehicleModel> builder)
  {
    builder.HasKey(vm => vm.Id);

    builder.Property(vm => vm.Name).HasMaxLength(100).IsRequired();

    builder.Property(vm => vm.IsActive).IsRequired();

    builder.HasIndex(vm => vm.Name).IsUnique();
  }
}
