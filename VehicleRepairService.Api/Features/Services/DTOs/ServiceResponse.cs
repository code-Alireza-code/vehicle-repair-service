namespace Features.Services.DTOs;

public sealed record ServiceResponse(
  int Id,
  string Name,
  string? Description,
  decimal Price,
  bool IsActive
);
