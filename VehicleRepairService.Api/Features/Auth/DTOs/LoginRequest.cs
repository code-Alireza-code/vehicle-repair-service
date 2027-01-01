using System.ComponentModel.DataAnnotations;

namespace Features.Auth.DTOs;

public sealed record LoginRequest(
    [property: Required]
    [property: StringLength(256)]
    [property: RegularExpression(@"^[a-zA-Z0-9_.-]+$")]
        string Username,
    [property: Required] string Password
);
