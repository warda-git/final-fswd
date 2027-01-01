# POSTMARK — The Office of Tomorrow

A locally runnable FSWD examination project scaffold based on the supplied 11-page brief. It contains a React + Redux client, a NestJS API, a shared charter interpreter, sample charters, a Postman collection, automated core tests and local PostgreSQL/Redis services.

## UI refresh (v3) and desk sign-in
The frontend uses a premium dark navy and champagne-gold visual system, responsive navigation, refined cards, focus states and reduced-motion support. A new sign-in screen provides local demonstration accounts for Clerk, Inspector and Judge. After sign-in, hearing actions are enabled only for the selected desk role in the browser UI. This is a **local demonstration gate**, not production authentication: credentials are client-side demo values and the NestJS API is not yet protected by server-side sessions or role guards.

## Important scope statement
This is a working foundation, not a claim that every advanced examination criterion is complete. The brief asks for extensive features including a formally independent certificate checker, minimum-support optimisation, complete permit-loss search, authenticated multi-role authority, durable PostgreSQL transaction/outbox design, Redis Streams workers, offline CRDT synchronisation, SSE replay, observability, deployment promotion and extensive browser/integration tests. Those advanced requirements are explicitly listed as remaining work in `docs/IMPLEMENTATION_STATUS.md`. Do not describe them as implemented during assessment unless you complete and verify them.

## Requirements
- Node.js 20 or newer
- npm
- Docker Desktop (only for PostgreSQL/Redis)

## Quick start
Open a terminal in this folder.

### 1. Install frontend dependencies
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

If you use Command Prompt (cmd.exe), the equivalent commands are `npm install` and `npm run dev`.
Open the Vite URL printed in the terminal (normally http://localhost:5173).

### 2. Start the API (second terminal)
```powershell
cd backend
npm.cmd install
npm.cmd run start:dev
```
API base URL: `http://localhost:3001/api`.

### 3. Start local infrastructure (optional for this foundation)
From the project root:
```bash
docker compose up -d
```
PostgreSQL is exposed locally on port 5432 and Redis on 6379. The current API foundation uses in-memory state; PostgreSQL and Redis are provisioned for the next persistence/worker implementation and are not yet wired into the API.

### 4. Run automated interpreter tests
From the project root:
```powershell
node --test tests/*.test.js
```

### 5. Build the frontend
```powershell
cd frontend
npm.cmd run build
```

## Demo sign-in
The first screen is the Postmark sign-in page. Choose a desk role and enter its local demo password:

| Desk | Demo password | Allowed hearing action in the UI |
|---|---|---|
| Clerk | `clerk123` | Open hearing and deliver letters |
| Inspector | `inspect123` | Seal an active hearing |
| Judge | `judge123` | Publish a sealed hearing |

Use **Sign out** in the top bar to return to the sign-in screen. These are demonstration-only credentials; do not reuse them or describe them as secure account authentication.

## Using the application
1. Sign in as **Clerk**.
2. Open **Charter Lab**.
3. Paste/edit a JSON charter in the editor.
4. Select **Validate & Analyse**.
5. Review fixed and grounded register results.
6. Open **Hearing Desk**, choose **Open hearing**, and process an enabled letter.
7. Sign out, sign in as **Inspector** and seal the hearing.
8. Sign out, sign in as **Judge** and publish the hearing.

The browser preview uses the same `shared/interpreter.js` implementation as the API. The supplied sample charter is `data/quay.json`; `data/mirror.json` is the second sample. The `morning.json` and `evening.json` files are demonstration input records.

## API endpoints
- `POST /api/charter/:id/analyse` — validate and analyse a charter JSON body.
- `GET /api/charter/:id` — retrieve the last accepted charter.
- `POST /api/hearing/:id/open` — open using `{ "startIndex": 0 }`.
- `POST /api/hearing/:id/deliver` — deliver using `{ "letter": "A" }`.
- `POST /api/hearing/:id/seal` — seal an active hearing.
- `POST /api/hearing/:id/publish` — publish a sealed hearing.

The API foundation is intentionally unauthenticated and in-memory. The browser role gate is only a demonstration aid; it does not secure API requests. It is suitable for local demonstration of the core flow, not production use.

## Submission preparation
- This archive is already named `242441.zip` for the supplied roll number.
- Add your own screenshots and real run outputs to `docs/evidence/`.
- Run tests and retain the terminal output; never fabricate test or deployment evidence.
- Keep credentials out of the ZIP. The local compose password is for disposable development only.
