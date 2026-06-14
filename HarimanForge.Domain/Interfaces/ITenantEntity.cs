namespace HarimanForge.Domain.Interfaces;

public interface ITenantEntity
{
    Guid CompanyId { get; set; }
    Guid BranchId { get; set; }
}
