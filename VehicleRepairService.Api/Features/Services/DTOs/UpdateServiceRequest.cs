using System.ComponentModel.DataAnnotations;

namespace Features.Services.DTOs;

public sealed record UpdateServiceRequest(
  [Required] [StringLength(150)] string Name,
  [StringLength(500)] string? Description,
  [Range(typeof(decimal), "0.01", "9999999999999999.99")] decimal Price,
  bool IsActive
);
