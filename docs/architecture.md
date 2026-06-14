# Hariman Forge Architecture

Hariman Forge Phase 1 is split into Domain, Application, Infrastructure, Api, and Client projects. Domain contains tenant, security, audit, activity, and number-series entities only. Application contains contracts, DTOs, service interfaces, and validators. Infrastructure contains EF Core, Identity persistence, interceptors, configurations, and foundational services. Api exposes authentication, policy authorization, middleware, SignalR, Hangfire, and composition root concerns. Client contains the React foundation shell.

No business modules are part of Phase 1.
