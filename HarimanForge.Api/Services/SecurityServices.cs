using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using HarimanForge.Application.Contracts;
using HarimanForge.Application.DTOs;
using HarimanForge.Domain.Entities;
using HarimanForge.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace HarimanForge.Api.Services;

public sealed class JwtOptions
{
    public const string SectionName = "Jwt";
    public string Issuer { get; set; } = "HarimanForge";
    public string Audience { get; set; } = "HarimanForge.Client";
    public string SigningKey { get; set; } = "ChangeThisLocalDevelopmentSigningKeyOnly-AtLeast32Characters";
    public int AccessTokenMinutes { get; set; } = 30;
    public int RefreshTokenDays { get; set; } = 7;
}

public sealed class CurrentUserService : ICurrentUserService
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public CurrentUserService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public Guid? UserId => Guid.TryParse(_httpContextAccessor.HttpContext?.User.FindFirstValue(ClaimTypes.NameIdentifier), out var id) ? id : null;
    public string? IpAddress => _httpContextAccessor.HttpContext?.Connection.RemoteIpAddress?.ToString();
}

public sealed class TenantContext : ITenantContext
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public TenantContext(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public Guid? CompanyId => GetGuidClaim("company_id") ?? GetGuidHeader("X-Company-Id");
    public Guid? BranchId => GetGuidClaim("branch_id") ?? GetGuidHeader("X-Branch-Id");

    private Guid? GetGuidClaim(string name) =>
        Guid.TryParse(_httpContextAccessor.HttpContext?.User.FindFirstValue(name), out var id) ? id : null;

    private Guid? GetGuidHeader(string name) =>
        Guid.TryParse(_httpContextAccessor.HttpContext?.Request.Headers[name].FirstOrDefault(), out var id) ? id : null;
}

public sealed class TokenService
{
    private readonly JwtOptions _options;
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly HarimanForgeDbContext _dbContext;

    public TokenService(IOptions<JwtOptions> options, UserManager<ApplicationUser> userManager, HarimanForgeDbContext dbContext)
    {
        _options = options.Value;
        _userManager = userManager;
        _dbContext = dbContext;
    }

    public async Task<AuthResponse> CreateAuthResponseAsync(ApplicationUser user, CancellationToken cancellationToken)
    {
        var roles = await _userManager.GetRolesAsync(user);
        var permissions = await GetPermissionsAsync(user.Id, cancellationToken);
        var expires = DateTime.UtcNow.AddMinutes(_options.AccessTokenMinutes);
        var accessToken = CreateAccessToken(user, roles, permissions, expires);
        var refreshToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));

        _dbContext.RefreshTokens.Add(new RefreshToken
        {
            UserId = user.Id,
            TokenHash = Hash(refreshToken),
            ExpiresAt = DateTime.UtcNow.AddDays(_options.RefreshTokenDays)
        });
        await _dbContext.SaveChangesAsync(cancellationToken);

        return new AuthResponse(accessToken, refreshToken, expires, new CurrentUserDto(user.Id, user.Email!, user.FullName, user.CompanyId, user.BranchId, roles.ToArray(), permissions));
    }

    public async Task<IReadOnlyCollection<string>> GetPermissionsAsync(Guid userId, CancellationToken cancellationToken)
    {
        return await _dbContext.UserRoles
            .Where(userRole => userRole.UserId == userId)
            .Join(_dbContext.RolePermissions, userRole => userRole.RoleId, rolePermission => rolePermission.RoleId, (_, rolePermission) => rolePermission.PermissionId)
            .Join(_dbContext.Permissions, permissionId => permissionId, permission => permission.Id, (_, permission) => permission.Code)
            .Distinct()
            .ToListAsync(cancellationToken);
    }

    public async Task<AuthResponse?> RefreshAsync(string refreshToken, CancellationToken cancellationToken)
    {
        var tokenHash = Hash(refreshToken);
        var storedToken = await _dbContext.RefreshTokens.Include(x => x.User)
            .SingleOrDefaultAsync(x => x.TokenHash == tokenHash, cancellationToken);

        if (storedToken?.User is null || !storedToken.IsActive)
        {
            return null;
        }

        storedToken.RevokedAt = DateTime.UtcNow;
        var response = await CreateAuthResponseAsync(storedToken.User, cancellationToken);
        storedToken.ReplacedByTokenHash = Hash(response.RefreshToken);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return response;
    }

    public async Task RevokeAsync(string refreshToken, CancellationToken cancellationToken)
    {
        var tokenHash = Hash(refreshToken);
        var storedToken = await _dbContext.RefreshTokens.SingleOrDefaultAsync(x => x.TokenHash == tokenHash, cancellationToken);
        if (storedToken is not null)
        {
            storedToken.RevokedAt = DateTime.UtcNow;
            await _dbContext.SaveChangesAsync(cancellationToken);
        }
    }

    private string CreateAccessToken(ApplicationUser user, IEnumerable<string> roles, IEnumerable<string> permissions, DateTime expires)
    {
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new(ClaimTypes.Email, user.Email ?? string.Empty),
            new("company_id", user.CompanyId.ToString()),
            new("branch_id", user.BranchId.ToString())
        };
        claims.AddRange(roles.Select(role => new Claim(ClaimTypes.Role, role)));
        claims.AddRange(permissions.Select(permission => new Claim("permission", permission)));

        var credentials = new SigningCredentials(new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_options.SigningKey)), SecurityAlgorithms.HmacSha256);
        var token = new JwtSecurityToken(_options.Issuer, _options.Audience, claims, expires: expires, signingCredentials: credentials);
        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public static string Hash(string value) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(value)));
}
