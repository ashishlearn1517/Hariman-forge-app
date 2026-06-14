using HarimanForge.Application.Contracts;
using HarimanForge.Domain.Entities;
using HarimanForge.Domain.Enums;
using HarimanForge.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace HarimanForge.Infrastructure.Services;

public sealed class NumberSeriesService : INumberSeriesService
{
    private readonly HarimanForgeDbContext _dbContext;

    public NumberSeriesService(HarimanForgeDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<string> GenerateAsync(Guid companyId, Guid branchId, NumberSeriesType seriesType, int year, CancellationToken cancellationToken = default)
    {
        await using var transaction = await _dbContext.Database.BeginTransactionAsync(System.Data.IsolationLevel.Serializable, cancellationToken);
        var series = await _dbContext.NumberSeries
            .SingleOrDefaultAsync(x => x.CompanyId == companyId && x.BranchId == branchId && x.SeriesType == seriesType && x.Year == year, cancellationToken);

        if (series is null)
        {
            series = new NumberSeries
            {
                CompanyId = companyId,
                BranchId = branchId,
                SeriesType = seriesType,
                Year = year,
                NextValue = 1
            };
            _dbContext.NumberSeries.Add(series);
        }

        var value = series.NextValue;
        series.NextValue++;
        await _dbContext.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return $"{seriesType}-{year}-{value:000000}";
    }
}

public sealed class ActivityLogService : IActivityLogService
{
    private readonly HarimanForgeDbContext _dbContext;

    public ActivityLogService(HarimanForgeDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task WriteAsync(Guid companyId, Guid branchId, Guid? userId, string activityType, string title, string? description, string? metadata, CancellationToken cancellationToken = default)
    {
        _dbContext.ActivityLogs.Add(new ActivityLog
        {
            CompanyId = companyId,
            BranchId = branchId,
            UserId = userId,
            ActivityType = activityType,
            Title = title,
            Description = description,
            Metadata = metadata
        });

        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
