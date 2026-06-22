# ScreenLedger

ScreenLedger is a full-stack screen usage workspace built as a monorepo with:

- `screenledger-backend`: Spring Boot API with JWT authentication, Spring Security, JPA, Flyway, and PostgreSQL
- `screenledger-frontend`: React, TypeScript, Tailwind CSS, React Router, and React Query client
- `docs`: API and database documentation

## Current Modules

- Authentication: register, login, logout, JWT session bootstrap
- User profile: view and update the current authenticated user
- Device management: add, edit, delete, and list user-owned devices
- Screen time tracking: add, edit, delete, and review per-device screen time entries grouped by day

## Quick Start

1. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

2. Run the backend:

   ```bash
   cd screenledger-backend
   mvn spring-boot:run
   ```

3. Run the frontend:

   ```bash
   cd screenledger-frontend
   npm install
   npm run dev
   ```

## Default URLs

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

## Frontend Routes

- `/login`
- `/register`
- `/app`
- `/app/devices`
- `/app/screen-time`
- `/app/profile`

## Environment

The backend reads its PostgreSQL and JWT configuration from environment variables with sensible local defaults.

The frontend reads:

- `VITE_API_BASE_URL` defaulting to `http://localhost:8080/api/v1`

## Notes

- Screen time entries default to the current date in the frontend.
- Screen time is stored internally as `total_minutes` in the backend.
- Duplicate screen time entries for the same device and date are blocked.
