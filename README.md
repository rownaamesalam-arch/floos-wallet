
# floos-wallet

## Problem
Building the foundation of an electronic wallet backend API.

## Decision
Using TypeScript from the beginning with strict mode enabled to catch type-related errors early and maintain a safer codebase.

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
