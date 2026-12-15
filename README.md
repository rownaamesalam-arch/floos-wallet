# floos-wallet

## Problem

Building the foundation of an electronic wallet backend API.

## Decisions

Money is stored as integer minor units, never as a float. A balance of 10.50 EGP is stored as 1050, because floating-point arithmetic loses precision on money.

The application is written in TypeScript with strict mode enabled, so type errors are caught at build time.

## Project Structure

- app.ts: configures the Express application, middleware and routes.
- server.ts: starts the HTTP server and listens on port 3000.

This separation lets automated tests import the application without starting the server.

## How to Run

npm install
npm run build
npm start

The server runs on http://localhost:3000

## Health Check

curl http://localhost:3000/health

200 OK

{
  "status": "ok"
}

## Wallet API

### Create Wallet

POST /wallets

Request body:

{
  "currency": "EGP"
}

201 Created

{
  "message": "created wallet successfully",
  "data": {
    "id": "f98c97e6-b9c2-4403-9628-2844bc8aa6d4",
    "currency": "EGP",
    "balance": 0
  }
}

400 Bad Request, with a consistent body of {"message": "..."}:

- request body is required
- currency required
- currency must be string
- unsupported currency

Supported currencies: EGP, USD.

## Testing

npm test

The tests use Vitest and Supertest and run against the app without starting the HTTP server.

- Creating a wallet with a valid currency returns 201 with an id.
- Creating a wallet with an unsupported currency returns 400.
- No wallet is added when the request is rejected.