using System.ComponentModel.DataAnnotations;
using Common.Validation;

namespace Features.Auth.DTOs;

public sealed record RegisterRequest(
    [property: Required]
    [property: StringLength(256)]
    [property: RegularExpression(@"^[a-zA-Z0-9_.-]+$")]
        string Username,
    [property: Required] [property: MinLength(8)] [property: Ascii] string Password
);
