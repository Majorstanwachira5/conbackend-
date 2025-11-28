# Server - Detailed Setup

## Prerequisites
- Node 18+
- Docker (optional but recommended for dev)
- If running without Docker: MongoDB and Postgres installed and running locally.

## Environment
Copy `.env.example` to `.env` and update values.

## Running with Docker Compose (recommended for dev)
1. `docker compose up --build`
2. Wait for services to start. The server will connect to Mongo and Postgres using internal Docker hostnames.
3. Open another terminal to run migrations and seeds:
   - `docker compose exec server npm run migrate`
   - `docker compose exec server npm run seed`
   - `docker compose exec server node src/tools/seed_mongo_admin.js`
4. API available at `http://localhost:4000`
5. **Swagger API Documentation**: `http://localhost:4000/api-docs`

## Running locally (no Docker)
1. Ensure MongoDB and Postgres are accessible via the URIs in `.env`.
2. Install dependencies:
   - `cd server && npm install`
3. Run migrations and seeds:
   - `npm run migrate`
   - `npm run seed`
   - `node src/tools/seed_mongo_admin.js`
4. Start in dev:
   - `npm run dev`
5. **Swagger API Documentation**: `http://localhost:4000/api-docs`

## API Documentation

Complete interactive API documentation with Swagger UI is available at:
- **http://localhost:4000/api-docs**

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint information, authentication flow, and example requests.

## Production considerations
- Use env vars and secrets manager (do not commit `.env`).
- Use managed DB (Mongo Atlas, RDS) and managed S3.
- Use HTTPS and proper CORS origin restrictions.
- Harden JWT secret and token rotation strategy.
- Add logging, monitoring and backups.
