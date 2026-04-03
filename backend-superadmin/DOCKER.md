# BeSecure Admin API — Docker Setup Guide

## The Only Requirement

**Docker Desktop** — nothing else needed on your machine.

- Windows → https://docs.docker.com/desktop/install/windows-install/
- Mac     → https://docs.docker.com/desktop/install/mac-install/
- Linux   → https://docs.docker.com/desktop/install/linux-install/

No Node.js. No PostgreSQL. No Redis. No other installs.

---

## Quick Start

```bash
# 1. Extract the zip, open a terminal in the folder
cd besecure-admin-api

# 2. That's it — one command starts everything
docker compose up --build
```

### What happens automatically

| Step | What Docker does |
|------|-----------------|
| 1 | Pulls `postgres:15-alpine` and `redis:7-alpine` |
| 2 | Builds the NestJS API image (compiles TypeScript) |
| 3 | Waits until PostgreSQL and Redis are healthy |
| 4 | Compiles TypeScript to JavaScript |
| 5 | Runs all database migrations (creates 24 tables + indexes) |
| 6 | Seeds default roles, permissions, and super admin user |
| 7 | Starts NestJS with hot-reload on port 3000 |

### Access points

| What | URL |
|------|-----|
| API | http://localhost:3000 |
| Swagger UI | http://localhost:3000/docs |
| Health check | http://localhost:3000/health |
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |

---

## First Login

Use Swagger UI at http://localhost:3000/docs or any HTTP client:

```
POST http://localhost:3000/api/v1/auth/login

{
  "email":    "superadmin@besecure.com",
  "password": "Admin@Besecure2024!"
}
```

> ⚠️ Change this password immediately after first login.

---

## Optional Tools (pgAdmin + Redis UI)

```bash
docker compose --profile tools up --build
```

| Tool | URL | Login |
|------|-----|-------|
| pgAdmin 4 | http://localhost:5050 | admin@besecure.com / admin |
| Redis Commander | http://localhost:8081 | admin / admin |

pgAdmin is pre-configured — the BeSecure database connection is already set up.

---

## Common Commands

```bash
# Start everything (first time)
docker compose up --build

# Start in background
docker compose up --build -d

# Watch live logs
docker compose logs -f

# Watch only the API logs
docker compose logs -f api

# Stop (keeps your data)
docker compose down

# Stop and DELETE all data (fresh start)
docker compose down -v

# Rebuild API after changing code
docker compose up --build api

# Open a shell inside the API container
docker compose exec api sh

# Open PostgreSQL CLI
docker compose exec postgres psql -U postgres -d super_admin_db

# Open Redis CLI
docker compose exec redis redis-cli -a redis_secret_2024

# Run migrations manually
docker compose exec api npx typeorm migration:run -d dist/data-source.js

# Check migration status
docker compose exec api npx typeorm migration:show -d dist/data-source.js
```

---

## Connect a DB Client (TablePlus, DBeaver, DataGrip)

| Field | Value |
|-------|-------|
| Host | localhost |
| Port | 5432 |
| Database | super_admin_db |
| Username | postgres |
| Password | postgres_secret_2024 |

---

## Startup Logs (What to Expect)

```
besecure-admin-api  | ================================================
besecure-admin-api  |  BeSecure Admin API - Starting Up
besecure-admin-api  | ================================================
besecure-admin-api  |
besecure-admin-api  | [1/4] Waiting for PostgreSQL (postgres:5432)...
besecure-admin-api  |   PostgreSQL ready!
besecure-admin-api  |
besecure-admin-api  | [2/4] Waiting for Redis (redis:6379)...
besecure-admin-api  |   Redis ready!
besecure-admin-api  |
besecure-admin-api  | [3/4] Building TypeScript...
besecure-admin-api  |   Build complete!
besecure-admin-api  |
besecure-admin-api  | [4/4] Running database migrations...
besecure-admin-api  |   Migrations complete!
besecure-admin-api  |
besecure-admin-api  | Starting NestJS hot-reload server...
besecure-admin-api  | [Nest] LOG [NestApplication] Nest application successfully started
```

---

## Troubleshooting

**Port already in use?**

Edit `docker-compose.yml` and change the host port:
```yaml
ports:
  - '3001:3000'   # change 3000 to any free port
```

**Migrations fail?**

```bash
# Check what went wrong
docker compose logs api

# Try running migrations manually after containers are up
docker compose exec api npx typeorm migration:run -d dist/data-source.js
```

**Want a completely fresh database?**

```bash
docker compose down -v   # -v removes volumes (deletes all data)
docker compose up --build
```

**First startup is slow?**

The first run takes 2-3 minutes because Docker is:
- Downloading the base images (~200 MB total)
- Installing npm packages inside the container
- Compiling TypeScript

Subsequent starts are fast (images are cached).
