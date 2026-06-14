# Module Blueprint

Future business modules should place domain entities in `HarimanForge.Domain`, use `ITenantEntity`, configure EF mappings in `HarimanForge.Infrastructure/Configurations`, expose service contracts through `HarimanForge.Application/Contracts`, and implement business orchestration in service classes.

Every future business entity must include `CompanyId` and `BranchId` and will participate in tenant filtering.
