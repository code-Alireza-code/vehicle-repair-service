using System.ComponentModel.DataAnnotations;

namespace Features.Auth.DTOs;

public sealed record LoginRequest(
  [property: Required] [property: StringLength(256)] string Username,
  [property: Required] string Password
);
