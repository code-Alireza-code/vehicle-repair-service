using System.Runtime.CompilerServices;
using Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Data.Configurations;

public sealed class AppointmentConfiguration : IEntityTypeConfiguration<Appointment>
{
  public void Configure(EntityTypeBuilder<Appointment> builder)
  {
    builder.HasKey(a => a.Id);

    builder.Property(a => a.CustomerId).IsRequired();

    builder.Property(a => a.AppointmentDateTime).IsRequired();

    builder.Property(a => a.Status).IsRequired();

    builder.Property(a => a.PriceSnapshot).HasPrecision(18, 2).IsRequired();

    builder.Property(a => a.Notes).HasMaxLength(500);

    builder.Property(a => a.CreatedAt).IsRequired();

    builder
      .HasOne(a => a.Customer)
      .WithMany()
      .HasForeignKey(a => a.CustomerId)
      .OnDelete(DeleteBehavior.Restrict);

    builder
      .HasOne(a => a.Vehicle)
      .WithMany()
      .HasForeignKey(a => a.VehicleId)
      .OnDelete(DeleteBehavior.Restrict);

    builder
      .HasOne(a => a.Service)
      .WithMany()
      .HasForeignKey(a => a.ServiceId)
      .OnDelete(DeleteBehavior.Restrict);

    // A vehicle can have at most one active appointment at a time.(prevents race condition in DB level)
    builder.HasIndex(a => a.VehicleId).IsUnique().HasFilter("[Status] IN (0,1)");
  }
}
