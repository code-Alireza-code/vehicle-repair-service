using Data;
using Entities;
using Microsoft.AspNetCore.Identity;

namespace Extensions;

public static class IdentityExtensions
{
  public static IServiceCollection AddIdentityConfiguration(this IServiceCollection services)
  {
    services
      .AddIdentityCore<ApplicationUser>(options =>
      {
        options.User.AllowedUserNameCharacters=          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_.-";

        options.Password.RequiredLength = 8;
        options.Password.RequireDigit = false;
        options.Password.RequireLowercase = false;
        options.Password.RequireUppercase = false;
        options.Password.RequireNonAlphanumeric = false;
      })
      .AddRoles<IdentityRole>()
      .AddEntityFrameworkStores<ApplicationDbContext>();

    return services;
  }
}
