using Entities;
using Microsoft.AspNetCore.Identity;

namespace Infrastructure.Identity;

public static class IdentitySeeder
{
  public static async Task SeedAsync(IServiceProvider services, IConfiguration configuration)
  {
    await using var scope = services.CreateAsyncScope();

    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();

    string[] roles = ["Admin", "Customer"];

    foreach (var role in roles)
    {
      if (await roleManager.RoleExistsAsync(role))
        continue;

      var result = await roleManager.CreateAsync(new IdentityRole(role));

      if (!result.Succeeded)
      {
        throw new InvalidOperationException(
          $"Failed to create role '{role}': "
            + string.Join(", ", result.Errors.Select(e => e.Description))
        );
      }
    }

    var adminUsername =
      configuration["Admin:Username"]
      ?? throw new InvalidOperationException("Admin username is not configured.");

    var adminPassword =
      configuration["Admin:Password"]
      ?? throw new InvalidOperationException("Admin password is not configured.");

    var adminUser = await userManager.FindByNameAsync(adminUsername);

    if (adminUser is null)
    {
      adminUser = new ApplicationUser { UserName = adminUsername };

      var result = await userManager.CreateAsync(adminUser, adminPassword);

      if (!result.Succeeded)
      {
        throw new InvalidOperationException(
          "Failed to create initial Admin account: "
            + string.Join(", ", result.Errors.Select(e => e.Description))
        );
      }
    }

    if (!await userManager.IsInRoleAsync(adminUser, "Admin"))
    {
      var result = await userManager.AddToRoleAsync(adminUser, "Admin");

      if (!result.Succeeded)
      {
        throw new InvalidOperationException(
          "Failed to assign Admin role: "
            + string.Join(", ", result.Errors.Select(e => e.Description))
        );
      }
    }
  }
}
