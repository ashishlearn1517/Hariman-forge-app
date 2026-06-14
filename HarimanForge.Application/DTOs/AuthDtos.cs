namespace HarimanForge.Application.DTOs;

public sealed record LoginRequest(string Email, string Password);
public sealed record RefreshTokenRequest(string RefreshToken);
public sealed record AuthResponse(string AccessToken, string RefreshToken, DateTime ExpiresAt, CurrentUserDto User);
public sealed record CurrentUserDto(Guid Id, string Email, string? FullName, Guid CompanyId, Guid BranchId, IReadOnlyCollection<string> Roles, IReadOnlyCollection<string> Permissions);
