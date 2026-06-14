# Authentication

Authentication uses ASP.NET Identity users and roles, JWT access tokens, and hashed refresh tokens stored in SQL Server. Endpoints are:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh-token`
- `GET /api/auth/me`

JWTs include user id, email, company id, branch id, roles, and permission claims.
