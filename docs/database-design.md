# Database Design

Phase 1 tables include companies, branches, Identity tables, permissions, role permissions, user warehouse access placeholders, refresh tokens, number series, audit logs, and activity logs.

`NumberSeries` is unique by company, branch, series type, and year. Generation runs in a serializable transaction and increments `NextValue` safely for concurrent callers.

Audit logs are written by an EF Core SaveChanges interceptor. Services should not manually create audit rows.
