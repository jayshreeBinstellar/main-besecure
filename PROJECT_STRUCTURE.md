# BeSecure Starter-kit - Current Folder Structure & Connectivity

This markdown describes the repo structure as it exists today (4 apps), how the backends/frontends connect, how Super Admin connects to Tenant, and the current status of read-replica support.

## Repo Root

```text
D:\Nestjs-Projects\Starter-kit\
├─ backend-superadmin\
├─ backend-tenant\
├─ frontend-superadmin\
├─ frontend-tenant\
├─ schema-superadmin.prisma
├─ schema-tenant.prisma
├─ BeSecure-Folder-Structure.md
├─ ARCHITECTURE.md
└─ *Wireframes PDFs*
```

## Apps (What Each One Does)

- `backend-superadmin` (NestJS)
  - Master/SaaS API: tenants, provisioning, superadmin auth.
  - Owns the tenant registry and resolves tenant DB URLs.

- `backend-tenant` (NestJS)
  - Tenant API: runs against a tenant database chosen by request subdomain.
  - Uses Super Admin internal endpoint to resolve which DB to connect to.

- `frontend-superadmin` (React + Vite)
  - Super Admin portal UI (wireframe: Super Admin SSO Wireframes).
  - Uses Redux Toolkit (`src/redux`) for auth + tenants.

- `frontend-tenant` (React + Vite)
  - Tenant portal UI (wireframe: Tenant Admin / Client / End User PDFs).
  - Uses Redux Toolkit (`src/redux`) for auth + tenant metadata.

## Backend Folder Structure (Current)

### backend-superadmin

```text
backend-superadmin\src\
├─ common\
│  ├─ guards\
│  └─ utils\
├─ core\
│  └─ prisma\
├─ modules\
│  ├─ auth\
│  └─ tenants\
├─ provisioning\
└─ main.ts
```

### backend-tenant

```text
backend-tenant\src\
├─ core\
│  └─ prisma\
├─ modules\
│  ├─ auth\
│  ├─ metadata\
│  ├─ products  (temporary: backed by applications)
│  └─ users
└─ main.ts
```

## Frontend Folder Structure (Current)

### frontend-superadmin

```text
frontend-superadmin\src\
├─ components\
│  ├─ layout\
│  └─ ui\
├─ features\
│  ├─ auth\
│  └─ dashboard
├─ redux\
│  ├─ slices\
│  ├─ hooks.ts
│  └─ redux.ts
├─ services\
│  └─ api\
└─ App.tsx
```

### frontend-tenant

```text
frontend-tenant\src\
├─ components\
│  ├─ layout\
│  └─ ui
├─ features\
│  ├─ auth
│  └─ dashboard
├─ redux\
│  ├─ slices\
│  ├─ hooks.ts
│  └─ redux.ts
├─ services\
│  └─ api\
└─ App.tsx
```

## How Frontend and Backend Are Connected

```mermaid
flowchart LR
  FSA["frontend-superadmin"] -->|REST| BSA["backend-superadmin"]
  FT["frontend-tenant"] -->|REST| BSA
  FT -->|REST| BT["backend-tenant"]

  BT -->|Internal REST: /tenants/resolve/:subdomain| BSA

  BSA -->|Master DB| PGSA[(Postgres master)]
  BT -->|Tenant DB| PGT[(Postgres tenant DB)]
```

- Super Admin UI calls Super Admin backend for:
  - login + OTP
  - forgot/reset password
  - tenants CRUD

- Tenant UI calls:
  - Super Admin backend for tenant enrollment (create tenant)
  - Tenant backend for tenant-scoped login/signup and tenant features

## How Super Admin and Tenant Backends Connect

Tenant backend resolves which tenant database to connect to for each request:

1. `backend-tenant` extracts `subdomain` from the request `Host` header.
2. `backend-tenant` calls `backend-superadmin` internal endpoint:
   - `GET /tenants/resolve/:subdomain`
   - header: `x-internal-api-key: <INTERNAL_API_KEY>`
3. `backend-superadmin` returns `dbName` and `dbUrl` (computed via `TENANT_DB_URL_TEMPLATE`).
4. `backend-tenant` caches the resolution and creates Prisma clients per DB URL.

## Read Replica Support For Tenants

Status: partially prepared, not fully enabled.

- `backend-tenant` has `getReadClient()` and `getWriteClient()`.
- The resolver payload supports a future `dbUrlRead`, but Super Admin currently returns only `dbUrl`.

To fully enable read replicas:
1. Store a read-replica connection string (or template) in the master tenant registry.
2. Return `dbUrlRead` from `GET /tenants/resolve/:subdomain`.
3. Route read-only queries through `getReadClient()` and writes through `getWriteClient()`.

## Required Env (High Level)

- `backend-superadmin`
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `INTERNAL_API_KEY`
  - `TENANT_DB_URL_TEMPLATE` (example: `postgresql://user:pass@host:5432/{dbName}?schema=public`)

- `backend-tenant`
  - `JWT_SECRET`
  - `SUPERADMIN_URL`
  - `INTERNAL_API_KEY`
  - `TENANT_DB_URL_TEMPLATE`

- `frontend-superadmin` / `frontend-tenant`
  - `VITE_SUPERADMIN_API_URL` (or `VITE_BASE_DOMAIN` + `VITE_SUPERADMIN_API_PORT`)
  - `VITE_TENANT_API_URL` (tenant UI)
  - `VITE_BASE_DOMAIN`
  - `VITE_TENANT_FRONTEND_URL` (optional template: `http://{subdomain}.example.com`)
