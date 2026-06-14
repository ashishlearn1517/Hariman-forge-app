using HarimanForge.Domain.Enums;
using HarimanForge.Domain.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace HarimanForge.Domain.Entities;

public sealed class Company : BaseEntity
{
    public required string Name { get; set; }
    public string? Code { get; set; }
    public bool IsActive { get; set; } = true;
    public ICollection<Branch> Branches { get; set; } = new List<Branch>();
}

public sealed class Branch : BaseEntity
{
    public Guid CompanyId { get; set; }
    public required string Name { get; set; }
    public string? Code { get; set; }
    public bool IsActive { get; set; } = true;
    public Company? Company { get; set; }
}

public sealed class ApplicationUser : IdentityUser<Guid>, ITenantEntity
{
    public Guid CompanyId { get; set; }
    public Guid BranchId { get; set; }
    public string? FullName { get; set; }
    public bool IsActive { get; set; } = true;
    public Branch? Branch { get; set; }
    public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
}

public sealed class Role : IdentityRole<Guid>
{
    public string? Description { get; set; }
    public ICollection<RolePermission> RolePermissions { get; set; } = new List<RolePermission>();
}

public sealed class UserRole : IdentityUserRole<Guid>
{
}

public sealed class Permission : BaseEntity
{
    public required string Name { get; set; }
    public required string Code { get; set; }
    public string? Description { get; set; }
    public ICollection<RolePermission> RolePermissions { get; set; } = new List<RolePermission>();
}

public sealed class RolePermission
{
    public Guid RoleId { get; set; }
    public Guid PermissionId { get; set; }
    public Role? Role { get; set; }
    public Permission? Permission { get; set; }
}

public sealed class UserWarehouseAccess : BaseEntity, ITenantEntity
{
    public Guid CompanyId { get; set; }
    public Guid BranchId { get; set; }
    public Guid UserId { get; set; }
    public Guid WarehouseId { get; set; }
}

public sealed class RefreshToken : BaseEntity
{
    public Guid UserId { get; set; }
    public required string TokenHash { get; set; }
    public DateTime ExpiresAt { get; set; }
    public DateTime? RevokedAt { get; set; }
    public string? ReplacedByTokenHash { get; set; }
    public ApplicationUser? User { get; set; }
    public bool IsActive => RevokedAt is null && DateTime.UtcNow < ExpiresAt;
}

public sealed class NumberSeries : BaseEntity, ITenantEntity
{
    public Guid CompanyId { get; set; }
    public Guid BranchId { get; set; }
    public NumberSeriesType SeriesType { get; set; }
    public int Year { get; set; }
    public long NextValue { get; set; } = 1;
    public byte[] RowVersion { get; set; } = Array.Empty<byte>();
}

public sealed class AuditLog : BaseEntity
{
    public Guid? UserId { get; set; }
    public Guid? CompanyId { get; set; }
    public Guid? BranchId { get; set; }
    public required string EntityName { get; set; }
    public required string EntityId { get; set; }
    public required string Action { get; set; }
    public string? OldValues { get; set; }
    public string? NewValues { get; set; }
    public string? IpAddress { get; set; }
}

public sealed class ActivityLog : BaseEntity, ITenantEntity
{
    public Guid CompanyId { get; set; }
    public Guid BranchId { get; set; }
    public Guid? UserId { get; set; }
    public required string ActivityType { get; set; }
    public required string Title { get; set; }
    public string? Description { get; set; }
    public string? Metadata { get; set; }
}
