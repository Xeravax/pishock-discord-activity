<div align="center">

<img src="src/client/assets/pishock-mark.png" width="72" alt="">

# PiShock Discord Activity

**Consensual, multiplayer control of PiShock devices, inside a Discord voice channel or DM.**

The remote works like the one on pishock.com. Everyone links their own PiShock account,<br>
and the person wearing the device decides who can do what.

[![Tests](https://github.com/Xeravax/pishock-discord-activity/actions/workflows/test.yml/badge.svg?branch=release)](https://github.com/Xeravax/pishock-discord-activity/actions/workflows/test.yml)
[![Docker image](https://github.com/Xeravax/pishock-discord-activity/actions/workflows/docker-publish.yml/badge.svg)](https://github.com/Xeravax/pishock-discord-activity/pkgs/container/pishock-discord-activity)

[Safety](#safety) | [Using it](#using-it) | [Self-hosting](#self-hosting) | [Configuration](#configuration) | [Development](#development) | [Troubleshooting](#troubleshooting) | [Discord](https://discord.gg/M6XjdQmb3E)

<img src="docs/images/controller.png" width="860" alt="The controller: a list of friends in the activity, shock and vibrate panels with intensity sliders, and duration, warning, beep and hold buttons">

</div>

> [!CAUTION]
> **This application controls electrical shock devices that can cause physical harm, injury, or death if misused.**
>
> - You must be 18 or older.
> - Only use it with explicit, informed consent from everyone involved.
> - Start at the lowest intensity, and agree on a safe word and an emergency procedure first.
> - Never use it on anyone with a medical condition or an implanted device that makes shocks unsafe. Avoid sensitive body areas and follow PiShock's safety guidelines.
> - Follow your local laws. You are responsible for safe use.
>
> Using the app means accepting the [Terms of Service](src/client/components/TermsOfService.tsx) and [Privacy Policy](src/client/components/PrivacyPolicy.tsx).

## What it does

- Shock, vibrate and beep, with duration presets and random intensity
- Press and hold for continuous operation, if the wearer allows it
- Several shockers at once, each with its own settings
- A command queue, with priority for favorites
- Roulette, spun by one person or by a room vote the wearer can veto
- PiShock share codes, created and redeemed in the app
- A command log, and animated share cards for Discord
- A recap of every session, optionally sent as a DM

## Safety

Limits are checked on the server, whatever a client sends. A command for someone else's device goes through these checks in order, and is refused at the first one it fails:

```mermaid
flowchart LR
    A["<b>People</b><br>consent, bans,<br>both in this activity"] --> B["<b>Device</b><br>shared, not paused,<br>E-STOP released"]
    B --> C["<b>Limits</b><br>action, intensity,<br>duration, warning"]
    C --> D["<b>Wearer's rules</b><br>favorites, cooldown,<br>budget, approval"]
    D --> E["<b>Right before sending</b><br>E-STOP, pauses and<br>limits again"]
    E --> F([Shocker])
```

If the wearer uses the queue, the command waits there before the last check. Admins can skip some of the wearer's rules, see [Admins and app-wide bans](#using-it).

The effective limit is the strictest of the PiShock device maximum, the limits on that share, the wearer's personal limits and any limits set for that specific person. Each user can send at most 30 commands a minute.

### What the wearer controls

| Tool | What it does |
| --- | --- |
| E-STOP | Blocks all commands to a shocker until its owner releases it. Survives restarts |
| Activity Limits | Minimum and maximum intensity and duration, separately for shock, vibrate and beep |
| Required warning | Forces a vibration before every shock |
| Escalation cap | Limits how much stronger a shock can be than the previous one |
| Favorites only | Only people you starred can control you |
| Approve each command | Nothing runs until you accept it |
| Cooldowns | Minimum gap per sender, or between any two commands |
| Shock budget | Caps the number of shocks or total shock time, per session, per day or until you reset it |
| Check-ins | Asks "Still OK?" at an interval. A missed answer pauses all your shares and clears your queue |
| Per-person limits | Lower limits for specific people |
| Block | Stops one Discord user from controlling you |
| Log privacy | Decides who sees hits on you, and how much detail |

Favorites only, approvals, cooldowns, budgets, check-ins, per-person limits and roulette are off until the wearer turns them on.

<table>
<tr>
<th>Safety tools</th>
<th>Roulette</th>
</tr>
<tr>
<td><img src="docs/images/safety-tools.png" alt="The Extra features dialog, listing favorites only, approve each command, cooldowns, shock budget, check-ins, per-person limits and roulette"></td>
<td><img src="docs/images/roulette.png" alt="The roulette dialog, with a choice of actions and the options Spin now and Room vote"></td>
</tr>
</table>

### Restarts & safety

Run **exactly one instance**. Rate limits, holds and queue timers live in memory, so a second replica would not see them.

| State | Where it lives | On restart |
| --- | --- | --- |
| E-STOP latches | Postgres | Kept, commands stay blocked |
| Limits, bans, shares, queue settings | Postgres | Kept |
| Holds waiting for their warning | Memory | Dropped, the hold never starts |
| Active holds | Memory | Ended before a graceful exit (SIGTERM, such as `docker stop` or a deploy) |
| Rate limits, unfinished PiShock logins | Memory | Reset, users try again |

> [!WARNING]
> A hard kill (SIGKILL or running out of memory) gives the server no chance to end a hold. The device's own PiShock duration limit is then the last line of defense, so keep it low.

### Accounts and data

- PiShock API keys are stored encrypted with AES-256-GCM. A key created during linking is shown to its owner once, and the PiShock login token never reaches the browser.
- People can export their data, choose how long their logs are kept, and delete or anonymise their account. Deletion runs after 7 days and can be cancelled until then.

## Using it

1. Start the activity in a voice channel or DM and accept the safety and consent screens.
2. Link PiShock by logging in through PiShock and confirming the account, or enter a username and API key.
3. Choose which shockers to share and set your Activity Limits.
4. Pick a shocker, set intensity and duration, and press **Operate**. **Use Mode** switches to press and hold.

**SO** opens the settings of the selected shocker. The rest is under **Menu**.

<details>
<summary><b>Admins and app-wide bans</b></summary>

<br>

Discord users listed in `ADMIN_DISCORD_USER_IDS` get an **Admin panel** in the menu. The server checks every admin call, and everyone else gets a 404.

| Tab | What it is for |
| --- | --- |
| Overview | Live users, command counts, bans, E-STOPs, version and uptime |
| People | Search by name or Discord ID. Profiles show only counts and on/off flags, never keys, share codes, device names or who shocked whom |
| Bans | Ban or lift with a required reason, for one day up to permanently |
| Audit log | Recent admin actions, including profile views |
| Notice | A short banner shown to everyone |

A ban pauses the person's shares, clears their queue and closes their connections. They see the reason, the length, a reference ID and an appeal link, and can still export or delete their data. Lifting a ban leaves their shares paused until they turn them back on.

**Admin bypass** can skip favorites only, cooldowns, budgets, approvals and the queue. Going above a wearer's limits also needs that wearer's consent, given in three separate steps. E-STOP, consent, blocks, pauses, disabled actions, required warnings and the PiShock device maximum can never be bypassed. Every bypass is logged and the wearer is notified.

</details>

## Self-hosting

You need Docker with Compose, a [Discord application](https://discord.com/developers/applications), and a public HTTPS address with a reverse proxy such as Caddy, nginx or Traefik.

### 1. Set up the Discord application

1. Create an application. Its Application ID is `DISCORD_CLIENT_ID`.
2. Under **OAuth2**, copy the client secret to `DISCORD_CLIENT_SECRET`, and add the redirect your activity needs.
3. Under **Bot**, copy the token to `DISCORD_BOT_TOKEN`.
4. Copy the application's public key to `DISCORD_PUBLIC_KEY`.
5. Enable **Activities**, map `/` to your public host, and set the age rating to 18+.

### 2. Configure and start

```bash
git clone https://github.com/Xeravax/pishock-discord-activity.git
cd pishock-discord-activity
cp .env.example .env
```

Generate a value for `TOKEN_KEY`:

```bash
openssl rand -hex 32
```

Fill in `.env` (see [Configuration](#configuration)), then build and start:

```bash
docker compose up --build -d
```

Migrations run on every start.

### 3. Connect it

Point your reverse proxy at the host port (`PORT`, 3000 by default), including WebSocket upgrades. Set `PUBLIC_URL` to the HTTPS address and `TRUST_PROXY=1`, and check that it answers:

```bash
curl -sS https://activity.example.com/api/health
```

Launch the activity from Discord, link an account, and test E-STOP and your limits before anyone uses a device.

> [!IMPORTANT]
> Back up both the database and `TOKEN_KEY`. Without the key, stored PiShock keys cannot be decrypted and everyone has to link again.

<details>
<summary><b>Using the published image</b></summary>

<br>

The Discord client ID is baked into the UI at build time. The image on GHCR contains the ID of this project's own Discord application, so **it does not work with yours**. Build locally as above, or fork the repository, set the Actions variable `DISCORD_CLIENT_ID`, and let the workflow publish your own image.

Set the image in `.env`:

```ini
PISHOCK_IMAGE=ghcr.io/<owner>/<repo>:latest
```

```bash
docker compose -f docker-compose.ghcr.yml --env-file .env up -d
```

Tags are `latest`, a version without the `v` (`2.6.0`, `2.6`), or `develop`. This Compose file uses `develop` when `PISHOCK_IMAGE` is not set, and keeps its data in `./data`.

</details>

## Configuration

The server does not start while a required variable is empty. [`.env.example`](.env.example) has comments for each one.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string. The example value matches the Compose database |
| `DISCORD_CLIENT_ID` | Yes | Application ID, also baked into the UI build |
| `DISCORD_CLIENT_SECRET` | Yes | OAuth2 client secret |
| `TOKEN_KEY` | Yes | 32-byte key for encrypting PiShock keys, as hex or base64 |
| `PUBLIC_URL` | Yes | Public HTTPS address of the activity |
| `DISCORD_BOT_TOKEN` | For multiplayer | Verifies who is in the activity. Without it, nobody can control someone else's device |
| `DISCORD_PUBLIC_KEY` | With proxy auth | Verifies Discord proxy signatures |
| `REQUIRE_DISCORD_PROXY_AUTH` | No | `1` requires signatures on `/api/participants/*`. On in production unless set to `0`, which `.env.example` does |
| `PORT` | No | Host port, default `3000` |
| `TRUST_PROXY` | No | `1` behind a reverse proxy, so rate limits see real client addresses. Leave unset otherwise |
| `RATE_LIMIT_MAX` | No | API requests per minute per caller, default `600` |
| `CSP_ENFORCE` | No | `1` enforces the Content Security Policy, which only reports by default |
| `ADMIN_DISCORD_USER_IDS` | No | Comma-separated Discord IDs of admins |
| `DISCORD_COMMUNITY_GUILD_ID` | No | Server people can join so the bot can send recap DMs. The bot needs Create Invite there |
| `DISCORD_COMMUNITY_INVITE_URL` | No | Invite link for that server, also used for ban appeals |
| `DATA_DIR` | No | Cache for PiShock profile images, default `./data` |
| `PISHOCK_IMAGE` | No | Image used by `docker-compose.ghcr.yml` |

> [!NOTE]
> The two `DISCORD_COMMUNITY_*` variables default to this project's own server. When you host your own copy, set them to yours or to `off`.

## Development

You need Node.js 22.22.2+, 24.15+ or 26+, and a Postgres database.

```bash
npm install
cp .env.example .env
```

Fill in `.env` and point `DATABASE_URL` at your local Postgres. The dev server does not read `.env` by itself, so export it first:

```bash
set -a && . ./.env && set +a && npx prisma migrate deploy && npm run dev
```

Start the UI in a second terminal:

```bash
npm run dev:client
```

To work on the UI without Discord or a device, open `http://localhost:5173/?demo`. It uses mock data and never sends commands. The API still has to be running, or a reconnect screen covers the page.

| Command | What it does |
| --- | --- |
| `npm test` | Server tests: safety gates, validation, route invariants |
| `npm run test:client` | Client tests with Vitest |
| `npm run lint` | Type-aware oxlint |
| `npm run typecheck` | TypeScript, server and client |
| `npm run build` | Production build |
| `npm start` | Runs the production build |
| `npm run hooks:install` | Optional pre-commit hook |

<details>
<summary><b>Project layout</b></summary>

<br>

Fastify 5 and `ws` on the server, React 19 and Vite for the UI, Postgres 16 through Prisma 7, TypeScript throughout. One container serves both the API and the UI.

```
src/client/            React UI
  app/                 tested logic behind App.tsx
  components/          controller, settings, safety, logs, admin panel
  DemoApp.tsx          the ?demo page
src/server/
  routes/              HTTP handlers
  services/            database-backed domain logic
  schemas/             Zod request schemas
  pishock/             PiShock API, broker, login relay, command queue
  operate-policy.ts    limits, rate limit and hold timers
  realtime.ts          WebSocket hub
src/shared/            code used by both sides
prisma/                schema and migrations
test/                  server tests
scripts/ci/            bundle budget and smoke test
scripts/dev/           manual probes that can send real commands to real devices
```

</details>

<details>
<summary><b>API routes</b></summary>

<br>

All routes need a Discord bearer token, except health, version, announcements, cached profile images, the login exchange and the single-use export download. Clients also send their build in `X-Client-Version`, and an outdated build gets a 426.

| Area | Routes |
| --- | --- |
| Status | `GET /api/health`, `/api/version`, `/api/announcements`, `/api/broker/status` |
| Account | `POST /api/auth/discord`, `GET /api/me`, `POST`, `DELETE /api/consent` |
| PiShock link | `/api/pishock/login/start`, `status`, `confirm`, `cancel`, `POST /api/pishock/session/api-key`, `DELETE /api/pishock/session` |
| Control | `GET /api/devices`, `POST /api/operate`, `PUT /api/emergency-stop`, `POST /api/pause` |
| Other people | `POST /api/participants/status`, `POST /api/participants/:targetDiscordUserId/operate` |
| Activity shares | `GET`, `PUT /api/activity/share`, `/api/activity/settings`, `GET /api/activity/bans`, `PUT /api/activity/bans/:discordUserId` |
| PiShock shares | `POST`, `PUT /api/shares`, `DELETE /api/shares/:shareId` |
| Safety tools | `/api/safety/*` |
| Queue | `/api/queue/*` |
| Roulette | `POST /api/roulette`, `/api/roulette/:voteId/vote`, `/api/roulette/:voteId/veto` |
| Logs and history | `GET /api/logs`, `GET`, `PUT /api/logs/privacy`, `GET /api/me/history`, `/api/me/sessions` |
| Personal data | `/api/me/data`, `/api/me/export`, `/api/me/deletion` |
| Community | `GET /api/community`, `POST /api/community/join` |
| Admin | `/api/admin/*` |
| Realtime | WebSocket at `/api/ws` |

The data model is in [`prisma/schema.prisma`](prisma/schema.prisma).

</details>

### Contributing

Changes must keep or improve consent, limits, logging and E-STOP. Read the safety invariants in [CLAUDE.md](CLAUDE.md) before touching anything near device control, and only test on hardware you own or have consent to use. Run lint, typecheck and both test suites before opening a pull request against `develop`.

Every push to `release` creates a GitHub release and an image. Put `#major`, `#minor` or `#patch` in the commit message to choose the version bump, patch is the default.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Discord says `Invalid Origin` | The UI was built without your `DISCORD_CLIENT_ID`, or you are running an image built for another application. Rebuild |
| The activity does not load | The URL mapping in Discord, the reverse proxy and `PUBLIC_URL` must all use the same address |
| The app says the build is outdated | Close the activity and launch it again from Discord |
| You can use your own device but not a friend's | `DISCORD_BOT_TOKEN` is missing, or proxy auth is on without `DISCORD_PUBLIC_KEY` |
| PiShock login fails | Start the login again, confirm the right account, and check that the hub is online |
| A command is refused | Limits, a paused share, a block, a cooldown, the shock budget or an engaged E-STOP |
| Database errors at startup | Check that Postgres is healthy and can write to its data folder |
| The image cannot be pulled | Version tags have no `v`: `2.6.0`, not `v2.6.0` |

```bash
docker compose logs -f app
```

For anything else, open an [issue](https://github.com/Xeravax/pishock-discord-activity/issues) or ask on [Discord](https://discord.gg/M6XjdQmb3E). In an emergency, stop using the device and contact local emergency services.

## License and liability

This project is provided for educational purposes, as is and without warranties. The developers accept no responsibility for harm, injury or misuse. Users are responsible for operating their devices safely and for complying with the laws that apply to them.

<div align="center">
<sub>

[Releases](https://github.com/Xeravax/pishock-discord-activity/releases) | [Changelog](CHANGELOG.md) | [PiShock](https://pishock.com) | [Discord Activities](https://discord.com/developers/docs/activities/overview)

Built with the [Discord Embedded App SDK](https://github.com/discord/embedded-app-sdk). The interface is inspired by the official PiShock remote.

</sub>
</div>
