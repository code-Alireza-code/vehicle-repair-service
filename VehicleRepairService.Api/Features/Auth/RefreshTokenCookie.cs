namespace Features.Auth;

public static class RefreshTokenCookie
{
  private const string CookieName = "refreshToken";
  private const string CookiePath = "/api/auth";

  public static void Set(HttpContext context, string token, int expirationDays)
  {
    context.Response.Cookies.Append(
      CookieName,
      token,
      new CookieOptions
      {
        HttpOnly = true,
        // cookies only received via HTTPS in production mode
        Secure = context.RequestServices.GetRequiredService<IWebHostEnvironment>().IsProduction(),
        SameSite = SameSiteMode.Lax,
        Path = CookiePath,
        Expires = DateTimeOffset.UtcNow.AddDays(expirationDays),
      }
    );
  }

  public static void Clear(HttpContext context)
  {
    context.Response.Cookies.Delete(
      CookieName,
      new CookieOptions
      {
        HttpOnly = true,
        Secure = context.RequestServices.GetRequiredService<IWebHostEnvironment>().IsProduction(),
        SameSite = SameSiteMode.Lax,
        Path = CookiePath,
      }
    );
  }

  public static string? Get(HttpContext context)
  {
    return context.Request.Cookies.TryGetValue(CookieName, out var token) ? token : null;
  }
}
