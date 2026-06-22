# ScreenLedger API Documentation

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

Note: JWT logout is stateless. The frontend clears the token locally after calling this endpoint.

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

## Device Management

All device endpoints require:

```http
Authorization: Bearer <jwt>
```

### List Devices

- `GET /devices`

Response: `200 OK`

```json
[
  {
    "id": "uuid",
    "deviceName": "Work Laptop",
    "deviceType": "LAPTOP",
    "createdAt": "2026-06-22T08:00:00Z",
    "updatedAt": "2026-06-22T08:00:00Z"
  }
]
```

### Create Device

- `POST /devices`

Request body:

```json
{
  "deviceName": "iPhone 16",
  "deviceType": "MOBILE"
}
```

Response: `201 Created`

Returns the created device payload.

### Update Device

- `PUT /devices/{deviceId}`

Request body:

```json
{
  "deviceName": "Field Laptop",
  "deviceType": "LAPTOP"
}
```

Response: `200 OK`

Returns the updated device payload.

### Delete Device

- `DELETE /devices/{deviceId}`

Response: `204 No Content`

## Screen Time Tracking

All screen time endpoints require:

```http
Authorization: Bearer <jwt>
```

### Rules

- Date defaults to the current day when omitted on create
- Time is stored internally as `total_minutes`
- Duplicate entries for the same device and date are rejected

### Create Screen Time Entry

- `POST /screen-time-entries`

Request body:

```json
{
  "date": "2026-06-22",
  "deviceId": "uuid",
  "hours": 3,
  "minutes": 20
}
```

Response: `201 Created`

```json
{
  "id": "uuid",
  "date": "2026-06-22",
  "totalMinutes": 200,
  "hours": 3,
  "minutes": 20,
  "deviceId": "uuid",
  "deviceName": "iPhone",
  "deviceType": "MOBILE",
  "createdAt": "2026-06-22T08:00:00Z",
  "updatedAt": "2026-06-22T08:00:00Z"
}
```

### Update Screen Time Entry

- `PUT /screen-time-entries/{entryId}`

Request body:

```json
{
  "date": "2026-06-22",
  "deviceId": "uuid",
  "hours": 4,
  "minutes": 15
}
```

Response: `200 OK`

Returns the updated entry payload.

### Delete Screen Time Entry

- `DELETE /screen-time-entries/{entryId}`

Response: `204 No Content`

### List Screen Time Entries

- `GET /screen-time-entries`

Response: `200 OK`

Returns a flat list of user-owned entries sorted by date descending.

### View Entry History With Daily Totals

- `GET /screen-time-entries/history`

Response: `200 OK`

```json
[
  {
    "date": "2026-06-22",
    "totalMinutes": 455,
    "hours": 7,
    "minutes": 35,
    "entries": [
      {
        "id": "uuid",
        "date": "2026-06-22",
        "totalMinutes": 255,
        "hours": 4,
        "minutes": 15,
        "deviceId": "uuid",
        "deviceName": "Laptop",
        "deviceType": "LAPTOP",
        "createdAt": "2026-06-22T08:15:00Z",
        "updatedAt": "2026-06-22T08:15:00Z"
      },
      {
        "id": "uuid",
        "date": "2026-06-22",
        "totalMinutes": 200,
        "hours": 3,
        "minutes": 20,
        "deviceId": "uuid",
        "deviceName": "iPhone",
        "deviceType": "MOBILE",
        "createdAt": "2026-06-22T08:00:00Z",
        "updatedAt": "2026-06-22T08:00:00Z"
      }
    ]
  }
]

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

Example duplicate-entry response:

```json
{
  "timestamp": "2026-06-22T08:16:00Z",
  "status": 409,
  "error": "Conflict",
  "message": "A screen time entry already exists for this device on 2026-06-22",
  "path": "/api/v1/screen-time-entries"
}
```
