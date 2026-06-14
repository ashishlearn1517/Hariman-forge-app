using System.Text.Json;
using HarimanForge.Application.Contracts;
using HarimanForge.Domain.Entities;
using HarimanForge.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Diagnostics;

namespace HarimanForge.Infrastructure.Interceptors;

public sealed class AuditSaveChangesInterceptor : SaveChangesInterceptor
{
    private readonly ICurrentUserService _currentUser;

    public AuditSaveChangesInterceptor(ICurrentUserService currentUser)
    {
        _currentUser = currentUser;
    }

    public override InterceptionResult<int> SavingChanges(DbContextEventData eventData, InterceptionResult<int> result)
    {
        AddAuditLogs(eventData.Context);
        return base.SavingChanges(eventData, result);
    }

    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData eventData,
        InterceptionResult<int> result,
        CancellationToken cancellationToken = default)
    {
        AddAuditLogs(eventData.Context);
        return base.SavingChangesAsync(eventData, result, cancellationToken);
    }

    private void AddAuditLogs(DbContext? context)
    {
        if (context is null)
        {
            return;
        }

        var entries = context.ChangeTracker.Entries()
            .Where(x => x.Entity is not AuditLog && x.State is EntityState.Added or EntityState.Modified or EntityState.Deleted)
            .ToList();

        foreach (var entry in entries)
        {
            var key = entry.Properties.FirstOrDefault(x => x.Metadata.IsPrimaryKey())?.CurrentValue?.ToString() ?? string.Empty;
            var tenant = entry.Entity as ITenantEntity;

            context.Set<AuditLog>().Add(new AuditLog
            {
                UserId = _currentUser.UserId,
                CompanyId = tenant?.CompanyId,
                BranchId = tenant?.BranchId,
                EntityName = entry.Entity.GetType().Name,
                EntityId = key,
                Action = entry.State.ToString(),
                OldValues = entry.State == EntityState.Added ? null : SerializeValues(entry, false),
                NewValues = entry.State == EntityState.Deleted ? null : SerializeValues(entry, true),
                IpAddress = _currentUser.IpAddress
            });
        }
    }

    private static string SerializeValues(EntityEntry entry, bool current)
    {
        var values = entry.Properties
            .Where(x => !x.Metadata.IsShadowProperty() && !x.Metadata.IsConcurrencyToken)
            .ToDictionary(x => x.Metadata.Name, x => current ? x.CurrentValue : x.OriginalValue);

        return JsonSerializer.Serialize(values);
    }
}
