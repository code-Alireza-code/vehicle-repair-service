using Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Data;

public class ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
  : IdentityDbContext<ApplicationUser>(options)
{
  public DbSet<VehicleModel> VehicleModels => Set<VehicleModel>();
  public DbSet<Vehicle> Vehicles => Set<Vehicle>();
  public DbSet<Service> Services => Set<Service>();
  public DbSet<Appointment> Appointments => Set<Appointment>();
  public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

  protected override void OnModelCreating(ModelBuilder builder)
  {
    base.OnModelCreating(builder);

    builder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
  }
};
