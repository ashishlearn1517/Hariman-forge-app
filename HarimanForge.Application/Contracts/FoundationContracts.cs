using HarimanForge.Domain.Enums;

namespace HarimanForge.Application.Contracts;

public interface ITenantContext
{
    Guid? CompanyId { get; }
    Guid? BranchId { get; }
}

public interface ICurrentUserService
{
    Guid? UserId { get; }
    string? IpAddress { get; }
}

public interface INumberSeriesService
{
    Task<string> GenerateAsync(Guid companyId, Guid branchId, NumberSeriesType seriesType, int year, CancellationToken cancellationToken = default);
}

public interface IActivityLogService
{
    Task WriteAsync(Guid companyId, Guid branchId, Guid? userId, string activityType, string title, string? description, string? metadata, CancellationToken cancellationToken = default);
}
