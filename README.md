# floos-wallet

## Problem

Building the foundation of an electronic wallet backend API.

## Decisions

Money is stored as integer minor units, never as a float. A balance of 10.50 EGP is stored as 1050, because floating-point arithmetic loses precision on money.

The application is written in TypeScript with strict mode enabled, so type errors are caught at build time.

Wallets are persisted in PostgreSQL instead of memory, so a server restart does not lose data. The balance column is BIGINT and holds minor units, matching the integer representation used by the API.

## Project Structure

- `src/app.ts`: configures the Express application, middleware and routes.
- `src/server.ts`: starts the HTTP server and listens on port 3000.
- `src/config/database.ts`: creates the PostgreSQL connection pool from environment variables.
- `schema.sql`: creates the wallets table in PostgreSQL.

This separation lets automated tests import the application without starting the server.

## How to Run

Install dependencies:

```bash
npm install
```

Create the PostgreSQL database:

```sql
CREATE DATABASE floos_wallet;
```

Copy `.env.example` to `.env` and fill in `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.

Run the database schema from the project root before starting the application:

```bash
psql -U postgres -d floos_wallet -f schema.sql
```

Build and start the application:

```bash
npm run build
npm start
```

The server runs on http://localhost:3000.

## Health Check

```bash
curl http://localhost:3000/health
```

200 OK

```json
{
  "status": "ok"
}
```

## Wallet API

### Create Wallet

`POST /wallets`

Request body:

```json
{
  "currency": "EGP"
}
```

201 Created

```json
{
  "id": "f98c97e6-b9c2-4403-9628-2844bc8aa6d4",
  "currency": "EGP",
  "balance": 0
}
```

400 Bad Request, with a consistent body of `{"message": "..."}`:

- request body is required
- currency required
- currency must be string
- unsupported currency

Supported currencies: EGP, USD.

## Testing

```bash
npm test
```

The tests use Vitest and Supertest and run against the app without starting the HTTP server.

The tests need a running PostgreSQL database with the connection variables set.

- Creating a wallet with a valid currency returns 201 with an id.
- Creating a wallet with an unsupported currency returns 400.
- No wallet is added when the request is rejected.
