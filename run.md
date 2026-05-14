# CoRide Kitchen — Run Reference

All commands are run from the **project root** (`/home/runner/workspace`).

---

## Project Structure

```
/home/runner/workspace/
├── artifacts/
│   ├── api-server/        — Express API server (@workspace/api-server)
│   ├── chef-app/          — Expo React Native mobile app (@workspace/chef-app)
│   └── mockup-sandbox/    — Vite component preview canvas (@workspace/mockup-sandbox)
├── lib/
│   ├── api-client-react/  — Generated React Query hooks
│   ├── api-spec/          — OpenAPI spec + codegen config
│   ├── api-zod/           — Generated Zod schemas
│   └── db/                — Drizzle ORM schema + migrations
├── scripts/               — Shared utility scripts
├── pnpm-workspace.yaml    — Workspace catalog & package discovery
├── tsconfig.json          — Root TS solution file (libs only)
└── tsconfig.base.json     — Shared strict TS defaults
```

---

## Prerequisites

- **Node.js**: v24
- **Package manager**: pnpm
- **Install all dependencies** (run once, or after adding packages):
  ```bash
  pnpm install
  ```

---

## Running Each Service

### 1. API Server
- **Package**: `@workspace/api-server`
- **Path**: `artifacts/api-server/`
- **Port**: `8080` (set via `PORT` env var)
- **Preview path**: `/api`
- **Health check**: `/api/healthz`

```bash
# Development (build then start with hot reload)
pnpm --filter @workspace/api-server run dev

# Build only
pnpm --filter @workspace/api-server run build

# Start only (after build)
pnpm --filter @workspace/api-server run start
```

**Required env vars:**
| Variable | Value | Notes |
|----------|-------|-------|
| `PORT` | `8080` | Server listen port |
| `NODE_ENV` | `development` / `production` | |
| `DATABASE_URL` | `postgres://...` | PostgreSQL connection string |

---

### 2. Chef App (Expo / React Native)
- **Package**: `@workspace/chef-app`
- **Path**: `artifacts/chef-app/`
- **Port**: `26022` (set via `PORT` env var)
- **Preview path**: `/` (Expo domain routing)

```bash
# Development (Expo dev server)
pnpm --filter @workspace/chef-app run dev

# Build (web export)
pnpm --filter @workspace/chef-app run build

# Serve production build
pnpm --filter @workspace/chef-app run serve
```

**Required env vars:**
| Variable | Value | Notes |
|----------|-------|-------|
| `PORT` | `26022` | Expo Metro bundler port |
| `REPLIT_EXPO_DEV_DOMAIN` | set by Replit | Expo proxy domain |
| `REPLIT_DEV_DOMAIN` | set by Replit | Public dev domain |
| `REPL_ID` | set by Replit | Repl identifier |

The full dev command (as run by the workflow):
```bash
EXPO_PACKAGER_PROXY_URL=https://$REPLIT_EXPO_DEV_DOMAIN \
EXPO_PUBLIC_DOMAIN=$REPLIT_DEV_DOMAIN \
EXPO_PUBLIC_REPL_ID=$REPL_ID \
REACT_NATIVE_PACKAGER_HOSTNAME=$REPLIT_DEV_DOMAIN \
pnpm exec expo start --localhost --port $PORT
```

---

### 3. Mockup Sandbox (Canvas / Component Preview)
- **Package**: `@workspace/mockup-sandbox`
- **Path**: `artifacts/mockup-sandbox/`
- **Port**: `8081` (set via `PORT` env var)
- **Preview path**: `/__mockup`

```bash
# Development
pnpm --filter @workspace/mockup-sandbox run dev

# Build
pnpm --filter @workspace/mockup-sandbox run build

# Preview production build
pnpm --filter @workspace/mockup-sandbox run preview
```

**Required env vars:**
| Variable | Value |
|----------|-------|
| `PORT` | `8081` |
| `BASE_PATH` | `/__mockup` |

---

## Running All Services Together

Replit manages this automatically via workflows. To start everything manually:

```bash
# Terminal 1 — API Server
PORT=8080 pnpm --filter @workspace/api-server run dev

# Terminal 2 — Chef App
PORT=26022 pnpm --filter @workspace/chef-app run dev

# Terminal 3 — Mockup Sandbox
PORT=8081 BASE_PATH=/__mockup pnpm --filter @workspace/mockup-sandbox run dev
```

---

## Library & Codegen Commands

```bash
# Regenerate API hooks + Zod schemas from OpenAPI spec
pnpm --filter @workspace/api-spec run codegen

# Push DB schema changes to development database
pnpm --filter @workspace/db run push

# Force push (destructive, dev only)
pnpm --filter @workspace/db run push-force
```

---

## Typecheck & Build

```bash
# Full typecheck (libs first, then all leaf packages)
pnpm run typecheck

# Typecheck libs only
pnpm run typecheck:libs

# Build all packages
pnpm run build

# Typecheck a single package
pnpm --filter @workspace/api-server run typecheck
pnpm --filter @workspace/chef-app run typecheck
pnpm --filter @workspace/mockup-sandbox run typecheck
```

---

## Proxy Routing (Shared Dev Proxy on port 80)

All services are accessed through a shared reverse proxy at `localhost:80`:

| Path | Service | Local Port |
|------|---------|------------|
| `/api` | API Server | 8080 |
| `/` | Chef App (Expo) | 26022 |
| `/__mockup` | Mockup Sandbox | 8081 |

> Always use `localhost:80/<path>` for curl/testing — never call service ports directly.

---

## Status Check

```bash
# API health check
curl localhost:80/api/healthz
```
