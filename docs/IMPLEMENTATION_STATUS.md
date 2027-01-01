# Implementation status — Postmark

This archive is an incremental project foundation, not a completed implementation of every item in the 150-mark brief.

## Implemented in this archive
- React + Redux frontend with Overview, Charter Lab, Public Register, Hearing Desk, Journal and Release Notes views.
- Premium responsive dark navy / gold UI refinement.
- Browser-only Clerk / Inspector / Judge demo sign-in and role-gated hearing controls.
- Shared charter interpreter used by the browser and imported by the NestJS service.
- Fixed-register and grounded-register analysis exposed in the current UI.
- Basic local hearing flow and sample charter data.
- Eight automated interpreter tests.

## Not yet implemented or not verified
- Server-side authentication, sessions, refresh rotation, role guards and multi-replica sign-out.
- Complete parser diagnostics/source locations and every Part A proof/certificate requirement.
- Independent checker, minimum supports, circularity witnesses and permit-loss optimisation.
- Full graph closure, shortest witnesses and termination ranking evidence.
- Full routed React/Redux hearing state, historical decision reconstruction, fork comparison and accessible graph/table interactions.
- Durable IndexedDB/service-worker offline CRDT annotations, SSE replay and browser partition tests.
- PostgreSQL/TypeORM transactions, idempotent receipts, locks, migrations and query-plan evidence.
- Transactional outbox, Redis Streams worker recovery, bulletin prefix reconciliation and resumable fenced jobs.
- NGINX multi-replica deployment, telemetry, dashboards, load testing, GitHub Actions release chain and rollback evidence.
- Full Part D appeal bundle and examiner-change evidence.

## Verification notes
The existing Node interpreter test suite passed 8/8 tests in the authoring environment. The frontend production build was not verified here because Vite dependencies were unavailable and dependency installation timed out. Install dependencies and run the build locally before submission.
