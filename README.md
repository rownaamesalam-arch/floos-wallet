# floos-wallet

## Problem

Building the foundation of an electronic wallet backend API.

## Decision

Using TypeScript from the beginning with strict mode enabled to catch type-related errors early and maintain a safer codebase.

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