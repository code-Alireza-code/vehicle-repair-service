using System.ComponentModel.DataAnnotations;

namespace Features.Auth.DTOs;

public sealed record RegisterRequest(
  [property: Required] [property: StringLength(256)] string Username,
  [property: Required] [property: MinLength(8)] string Password
);
