# floos-wallet

## Problem

Building the foundation of an electronic wallet backend API.

## Decision

Using integer-based monetary values (minor units) for financial calculations to avoid floating-point precision errors.

Using TypeScript with strict mode enabled to catch type-related errors early and maintain a safer codebase.

## Project Structure

The application is separated into two main responsibilities:

- `app.ts`: Configures the Express application, middleware, and routes.
- `server.ts`: Starts the HTTP server and listens on port 3000.

This separation allows automated tests to import the application without starting the server.

## How to Run

Install dependencies:

```bash
npm install
```

Build the TypeScript code:

```bash
npm run build
```

Start the server:

```bash
npm start
```

The server runs on:

http://localhost:3000

## Health Check

Request:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

Expected HTTP Status: `200 OK`

## Wallet API

### Create Wallet

**Endpoint:**

`POST /wallets`

**Description:**

Creates a new wallet using the provided currency.

**Request Body:**

```json
{
  "currency": "EGP"
}
```

**Expected Responses:**

- `201 Created`: Wallet created successfully.
- `400 Bad Request`: Invalid request or unsupported currency.

## Testing

Run automated tests using Vitest:

```bash
npm test
```

The tests use Supertest to verify the wallet API.

### Wallet Tests

- Successfully create a wallet using a valid currency.
- Reject wallet creation when an invalid currency is provided.
- Verify that no wallet is added when the request is rejected.

The application is tested without starting the HTTP server.