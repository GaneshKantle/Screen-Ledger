# ScreenLedger

ScreenLedger is a Phase 1 full-stack screen inventory and account foundation built as a monorepo with:

- `screenledger-backend`: Spring Boot API with JWT authentication, Spring Security, JPA, Flyway, and PostgreSQL
- `screenledger-frontend`: React, TypeScript, Tailwind CSS, React Router, and React Query client
- `docs`: API and database documentation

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

## Environment

The backend reads its PostgreSQL and JWT configuration from environment variables with sensible local defaults.

The frontend reads:

- `VITE_API_BASE_URL` defaulting to `http://localhost:8080/api/v1`

