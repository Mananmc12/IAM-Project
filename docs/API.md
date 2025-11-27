# API Documentation

## Authentication
Authentication is handled via Keycloak. All protected endpoints require a Bearer Token in the Authorization header.

## Endpoints

### Auth
- **GET /api/auth/profile**
    - Description: Get current user profile. Auto-provisions user if not exists.
    - Auth: Required
    - Response: `User` object

### Admin (User Management)
- **GET /api/admin/users**
    - Description: List all users.
    - Auth: Admin
    - Response: `[User]`

- **POST /api/admin/users**
    - Description: Provision a new user.
    - Auth: Admin
    - Body: `{ "username": "string", "email": "string", "role": "string" }`
    - Response: `User` object

- **GET /api/admin/users/:id**
    - Description: Get user details.
    - Auth: Admin
    - Response: `User` object

- **PUT /api/admin/users/:id**
    - Description: Update user role or status.
    - Auth: Admin
    - Body: `{ "role": "string", "status": "string" }`
    - Response: `User` object

- **DELETE /api/admin/users/:id**
    - Description: Deprovision user (Disable in Keycloak + Soft delete in DB).
    - Auth: Admin
    - Response: `{ "message": "User deprovisioned successfully" }`

### Audit Logs
- **GET /api/admin/audit-logs**
    - Description: Get audit logs.
    - Auth: Admin
    - Query Params: `page`, `limit`, `user_id`
    - Response: `{ "total": number, "pages": number, "data": [AuditLog] }`

### Dashboards
- **GET /api/student/dashboard**
    - Auth: Student, Faculty, Admin
- **GET /api/faculty/dashboard**
    - Auth: Faculty, Admin
