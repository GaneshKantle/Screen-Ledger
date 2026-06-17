# ScreenLedger Phase 1 API Documentation

Base URL: `http://localhost:8080/api/v1`

Swagger UI: `http://localhost:8080/swagger-ui.html`

## Authentication

### Register

- `POST /auth/register`

Request body:

```json
{
  "firstName": "Ava",
  "lastName": "Morgan",
  "email": "ava@screenledger.com",
  "password": "StrongPass123"
}
```

Response: `201 Created`

```json
{
  "accessToken": "<jwt>",
  "tokenType": "Bearer",
  "expiresInSeconds": 7200,
  "user": {
    "id": "uuid",
    "firstName": "Ava",
    "lastName": "Morgan",
    "fullName": "Ava Morgan",
    "email": "ava@screenledger.com",
    "role": "USER",
    "active": true,
    "createdAt": "2026-06-17T08:00:00Z",
    "updatedAt": "2026-06-17T08:00:00Z"
  }
}
```

### Login

- `POST /auth/login`

Request body:

```json
{
  "email": "ava@screenledger.com",
  "password": "StrongPass123"
}
```

Response: `200 OK`

Returns the same payload shape as register.

### Logout

- `POST /auth/logout`

Response: `204 No Content`

Note: JWT logout is stateless in Phase 1. The frontend clears the token locally after calling this endpoint.

## User Module

All user endpoints require:

```http
Authorization: Bearer <jwt>
```

### Get Current User

- `GET /users/me`

Response: `200 OK`

```json
{
  "id": "uuid",
  "firstName": "Ava",
  "lastName": "Morgan",
  "fullName": "Ava Morgan",
  "email": "ava@screenledger.com",
  "role": "USER",
  "active": true,
  "createdAt": "2026-06-17T08:00:00Z",
  "updatedAt": "2026-06-17T08:00:00Z"
}
```

### Update Current User Profile

- `PUT /users/me`

Request body:

```json
{
  "firstName": "Avery",
  "lastName": "Morgan"
}
```

Response: `200 OK`

Returns the updated user profile.

## Validation and Error Shape

Example error response:

```json
{
  "timestamp": "2026-06-17T08:15:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/v1/auth/register",
  "validationErrors": {
    "email": "Email must be valid"
  }
}
```

