# StockPilot Backend

Express 5 and strict TypeScript API with manual dependency injection, PostgreSQL,
structured logging, centralized errors, and graceful shutdown.

## Setup

1. Copy `.env.example` to `.env` and update the PostgreSQL connection string.
2. Run `npm install`.
3. Run `npm run dev`.

The API is mounted at `/api/v1`; database health is `GET /api/v1/health`.

Routes map endpoints to controllers, controllers translate HTTP, services contain
application logic, and repositories own data access. `src/container.ts` wires the
layers together with constructor injection.
