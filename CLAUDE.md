# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Discord Activity (Fastify + React 19 + Prisma/Postgres) that lets consenting users control
PiShock **electrical shock devices**. Mistakes here can physically hurt people. Treat every
change near device control as safety-critical.

## Commands
```bash
npm test             # node --test: safety gates, validation, route invariants
npm run test:client  # vitest + Testing Library (src/client/**/*.test.tsx)
npm run lint         # oxlint --type-aware (typescript-eslint doesn't support TS 7)
npm run typecheck    # server + client (does NOT cover test/)
npm run build        # prisma generate + vite + tsc + scripts/postbuild.mjs
npm run dev          # API (tsx watch, :3000)   |   npm run dev:client   # Vite UI (:5173)

# One server test file (add --test-name-pattern="..." for one case; the preload is required)
node --import ./test/preload-env.mjs --import tsx --test test/safety-gates.test.ts
# One client test file (add -t "..." for one case)
npx vitest run src/client/app/limits.test.ts
# DB-backed tests are skipped unless DB_TESTS=1; they need a migrated, disposable Postgres
DB_TESTS=1 DATABASE_URL=postgresql://... npm test
```
The server does not load `.env` itself: `set -a && . ./.env && set +a` before
`npx prisma migrate deploy` / `npm run dev`. `http://localhost:5173/?demo` renders the UI with
mock data (`DemoApp.tsx`) and never sends commands, but still needs the API running.

Run `npm run lint && npm run typecheck && npm test && npm run test:client` before finishing. CI is blocking.

## Safety invariants — never weaken these
1. **Limits are enforced server-side only.** The client may send `canShock`, `maxIntensity`,
   etc.; the server ignores them. Ceilings come from `src/server/operate-policy.ts`
   (device max ∩ share/personal Activity Limits). Never trust `body.clientId` for routing.
2. **Every path that fires a device must go through the gates**: consent, rate limit,
   e-stop, PiShock pause, ban, mode flags, ceilings, clamps. `test/route-invariants.test.ts`
   statically enforces this and lists the only routes/files allowed to fire a device.
   If it fails after your change, fix the code — do not just edit the allowlist. Adding a
   new firing path needs an explicit review and a matching update to that test.
   In the operate routes, `isEmergencyStopLatched()` must run after the last `await` before
   each device command. Server-built commands (roulette) go through `submitServerCommand`.
3. **Queued commands are re-validated at execution time** (`command-queue-runtime.ts`).
4. **E-STOP is a DB-backed latch** (`emergencyStopShockerIds`) plus an in-memory pending
   overlay (`gateEmergencyStops`). Stop frames must never be blocked by limits.
5. **Holds must always end.** `scheduleHoldAutoEnd` timers live in memory; shutdown and
   crash handlers flush them via `endAllActiveHolds`. Keep both wired.
6. **Fail safe on restart/uncertainty**: unknown state means block or stop, not proceed.
7. Secrets: PiShock tokens are AES-GCM encrypted (`TOKEN_KEY`) and never sent to the
   browser. Don't log tokens, bearer headers, or `?token=` URLs (logger redacts these).

## How a command flows
- **Own device or a share code**: `POST /api/operate` (`routes/control.ts`) →
  `resolveOwnOperatePolicy` → clamps → `publishOperate`, or the HTTP `operateById` /
  `operateByShare` fallback. Despite the name, a share code can resolve to someone else's
  device (`policy.crossUser`); this route has none of the wearer's gates, so it answers 403
  `CROSS_USER_ROUTE` for everything except END. Don't bulk-clear stored `ActivityShare.shareCode`
  values: an unregistered code falls through to the claimed-website-share branch, which treats
  the caller as the owner and doesn't check the wearer's E-STOP.
- **Someone else's device**: `POST /api/participants/:id/operate` (`routes/participants.ts`)
  checks the Discord proxy signature, that both users are in the same Activity instance
  (bot token), bans, consent, share, e-stop, pause and limits, then the wearer's own rules via
  `admitWearerCommand` (`wearer-safety-runtime.ts`; the pure logic is in `wearer-safety.ts`).
  It fires directly, or enqueues if the wearer uses the queue.
- **Queue**: `pishock/command-queue.ts` is the scheduler; `command-queue-runtime.ts` wires it to
  the DB and devices and re-validates before sending.
- **Limits** are bands per mode (shock/vibrate/beep) intersected by `nestBands` (`limit-bands.ts`):
  device max ∩ share ∩ personal, then per-person in `buildEffectiveModes` (`wearer-safety.ts`).
- **Admin bypass** (`admin-bypass.ts`) skips only the wearer's soft gates and the queue line;
  exceeding limits also needs the wearer's stored consent. Its header lists what can never be
  bypassed.
- **To PiShock**: `pishock/broker.ts` holds one WebSocket per user and publishes commands;
  `pishock/client.ts` is the HTTP API; `pishock/relay.ts` is the account login flow.

## Layout
- `auth-plugin.ts` is a global preHandler: every `/api/*` route needs a Discord bearer token
  unless exempted there. It also refuses globally banned users and answers 426 when
  `X-Client-Version` doesn't match the server build, so client calls must use `apiFetch`.
- `src/server/routes/` thin-ish HTTP handlers; the operate routes deliberately keep their
  safety gates inline (the invariant test inspects them — don't hide gates in helpers).
- `src/server/services/` DB-backed domain logic, imported through the `session.ts` barrel.
- `src/server/schemas/` Zod request schemas; `security.ts` helmet/rate-limit/log redaction;
  `observability.ts` error handler + crash-safe hold flush.
- `src/server/realtime.ts` WebSocket hub (`/api/ws`) and presence. `RealtimeEvent` is declared
  separately in `src/client/realtime.ts`; change both together.
- `src/shared/` code used by both sides (warning levels, pause, presence, constants).
- `src/client/app/` pure, tested derivations extracted from the 3.9k-line `App.tsx`
  (device normalisation, friend shockers, limits, hubs); `components/official/` holds the
  helpers and sub-components split out of `OfficialController.tsx`.

## Conventions
- Request bodies are validated with Zod in `src/server/schemas/` via `parseBody()`.
  Schemas are non-strict (strip unknown keys) so older clients keep working; keep the
  existing error messages, and match what the client actually sends (e.g. `warning` is an
  object on both operate routes).
- Single-instance design: module-level `Map`s hold rate buckets, queues, broker sessions.
  Don't add horizontally-scaled assumptions; see README "Restarts & safety".
- New env vars go through `loadEnv()` in `src/server/env.ts` and `.env.example` + README.
- Prisma changes need a migration in `prisma/migrations/`. A model that stores user data must
  also be registered in `USER_DATA_MODELS` and handled by export/erase in
  `src/server/data-registry.ts` (a test checks only the registration).
- Admin routes live in `routes/admin.ts` and start with `if (!guard(req, reply)) return;`.
- Client lint warnings (`set-state-in-effect`, `refs`, `purity`) are known debt in the
  very large `App.tsx` / `OfficialController.tsx`; don't add new ones.
- Prettier config exists but the repo isn't reformatted — don't mass-format in feature PRs.
- `scripts/dev/` holds manual probes that can send real commands; never run them in CI.
- `scripts/ci/` runs in CI after `npm run build`: `client-bundle-report.mjs` (gzip budget —
  raise it deliberately, don't just bump it to pass), `smoke-built-app.mjs` (boots the build,
  checks the client is served + clean SIGTERM), `coverage-summary.mjs` (report only).

## Branches and releases
PRs target `develop`. Every push to `release` cuts a GitHub release, tag and Docker image;
`#major` / `#minor` / `#patch` in the head commit message picks the bump (default patch). CI
then writes `CHANGELOG.md` and `release-notes.json`. For hand-written notes, follow
`.cursor/skills/write-changelog/SKILL.md`.

## Not covered by tests (check by hand)
Discord iframe behaviour (CSP is report-only until `CSP_ENFORCE=1`), real PiShock API
responses, WebSocket realtime flows.
