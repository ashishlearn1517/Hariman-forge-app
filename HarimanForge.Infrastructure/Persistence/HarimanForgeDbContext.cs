using System.Linq.Expressions;
using HarimanForge.Application.Contracts;
using HarimanForge.Domain.Entities;
using HarimanForge.Domain.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HarimanForge.Infrastructure.Persistence;

public sealed class HarimanForgeDbContext
    : IdentityDbContext<ApplicationUser, Role, Guid, IdentityUserClaim<Guid>, UserRole, IdentityUserLogin<Guid>, IdentityRoleClaim<Guid>, IdentityUserToken<Guid>>
{
    private readonly ITenantContext? _tenantContext;

    public HarimanForgeDbContext(DbContextOptions<HarimanForgeDbContext> options) : base(options)
    {
    }

    public HarimanForgeDbContext(DbContextOptions<HarimanForgeDbContext> options, ITenantContext tenantContext) : base(options)
    {
        _tenantContext = tenantContext;
    }

    public DbSet<Company> Companies => Set<Company>();
    public DbSet<Branch> Branches => Set<Branch>();
    public DbSet<Permission> Permissions => Set<Permission>();
    public DbSet<RolePermission> RolePermissions => Set<RolePermission>();
    public DbSet<UserWarehouseAccess> UserWarehouseAccesses => Set<UserWarehouseAccess>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<NumberSeries> NumberSeries => Set<NumberSeries>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
    public DbSet<ActivityLog> ActivityLogs => Set<ActivityLog>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);
        builder.ApplyConfigurationsFromAssembly(typeof(HarimanForgeDbContext).Assembly);

        foreach (var entityType in builder.Model.GetEntityTypes())
        {
            if (typeof(ITenantEntity).IsAssignableFrom(entityType.ClrType))
            {
                var companyProperty = entityType.FindProperty(nameof(ITenantEntity.CompanyId))!;
                var branchProperty = entityType.FindProperty(nameof(ITenantEntity.BranchId))!;
                if (!entityType.GetIndexes().Any(x => x.Properties.SequenceEqual([companyProperty])))
                {
                    entityType.AddIndex(companyProperty);
                }
                if (!entityType.GetIndexes().Any(x => x.Properties.SequenceEqual([branchProperty])))
                {
                    entityType.AddIndex(branchProperty);
                }
                builder.Entity(entityType.ClrType).HasQueryFilter(CreateTenantFilter(entityType.ClrType));
            }
        }
    }

    private LambdaExpression CreateTenantFilter(Type entityType)
    {
        var parameter = Expression.Parameter(entityType, "entity");
        var companyProperty = Expression.Call(typeof(EF), nameof(EF.Property), [typeof(Guid)], parameter, Expression.Constant(nameof(ITenantEntity.CompanyId)));
        var branchProperty = Expression.Call(typeof(EF), nameof(EF.Property), [typeof(Guid)], parameter, Expression.Constant(nameof(ITenantEntity.BranchId)));
        var companyContext = Expression.Property(Expression.Constant(this), nameof(CurrentCompanyId));
        var branchContext = Expression.Property(Expression.Constant(this), nameof(CurrentBranchId));
        var noTenant = Expression.OrElse(
            Expression.Equal(companyContext, Expression.Constant(null, typeof(Guid?))),
            Expression.Equal(branchContext, Expression.Constant(null, typeof(Guid?))));
        var tenantMatch = Expression.AndAlso(
            Expression.Equal(Expression.Convert(companyProperty, typeof(Guid?)), companyContext),
            Expression.Equal(Expression.Convert(branchProperty, typeof(Guid?)), branchContext));

        return Expression.Lambda(Expression.OrElse(noTenant, tenantMatch), parameter);
    }

    public Guid? CurrentCompanyId => _tenantContext?.CompanyId;
    public Guid? CurrentBranchId => _tenantContext?.BranchId;
}
