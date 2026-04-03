# BeSecure Starter-kit - Architecture and Scalable Structure

This repo is the starter-kit for a multi-tenant SSO platform (Okta / miniOrange / LastPass style).

It currently ships as 4 apps (2 backends + 2 frontends) and is evolving toward 4 portals:

- Super Admin Portal (SaaS owner)
- Tenant Admin Portal (org admin)
- Client Portal (external partner users)
- End User Portal (employees)

Wireframes at repo root:

- Super Admin SSO Wireframes.pdf
- Tenant Admin SSO Wireframes.pdf
- Client User SSO Wireframes.pdf
- End User SSO Wireframes.pdf

## Current Apps

- backend-superadmin (NestJS)
  - Port: 3001 (backend-superadmin/.env)
  - DB: Master/SaaS database (schema-superadmin.prisma)
- backend-tenant (NestJS)
  - Port: 3002 (backend-tenant/.env)
  - DB: Database-per-tenant (schema-tenant.prisma)
- frontend-superadmin (React + Vite)
  - Port: 5173
- frontend-tenant (React + Vite)
  - Port: 5174

## Request and Data Flow

```mermaid
flowchart LR
  FSA["frontend-superadmin (5173)"] -->|REST| BSA["backend-superadmin (3001)"]
  FT["frontend-tenant (5174)"] -->|REST| BSA
  FT -->|REST| BT["backend-tenant (3002)"]

  BT -->|Internal REST: /tenants/resolve/:subdomain| BSA

  BSA -->|Master DB| PGSA[(Postgres)]
  BT -->|Tenant DB| PGT[(Postgres)]
```

### Tenant DB Resolution (Scalable Pattern)

Tenant backend should not guess DB connection strings. The scalable approach is:

1. Tenant backend extracts subdomain from Host (example: acme.<base-domain>:3002 -> acme)
2. Tenant backend calls superadmin internal endpoint:
   - GET /tenants/resolve/:subdomain
   - Uses header x-internal-api-key (from INTERNAL_API_KEY env)
3. Superadmin returns tenant DB connection info (dbUrl, dbName)
4. Tenant backend caches (subdomain -> dbUrl) and reuses Prisma clients per connection string

Implementation:

- backend-superadmin: GET /tenants/resolve/:subdomain
- backend-tenant: TenantPrismaService resolves via SUPERADMIN_URL + INTERNAL_API_KEY and caches

Note: TenantPrismaService also includes an optional dbUrlRead slot for future read-replica support.

## Scalable Target Folder Structure

This is the target structure from BeSecure-Folder-Structure.md, adapted to the current repo layout.

### Backend (NestJS)

Each backend should converge on:

```text
src/
|- common/
|  |- constants/
|  |- decorators/
|  |- dto/
|  |- exceptions/
|  |- filters/
|  |- guards/
|  |- interceptors/
|  |- pipes/
|  `- utils/
|- config/
|- database/
|  |- tenant-connection-manager/
|  `- migrations/
|- security/
|  |- encryption/
|  |- jwt/
|  `- two-factor/
|- jobs/
|- modules/
|  |- auth/
|  |- tenants/
|  |- users/
|  |- clients/
|  |- groups/
|  |- roles/
|  |- applications/
|  |- sso/
|  |- credential-vault/
|  |- extension/
|  |- audit/
|  `- notifications/
`- main.ts
```

Status in this repo:

- backend-superadmin
  - Implemented: auth, tenants, provisioning, InternalApiKeyGuard
  - TODO (planned): plans/billing/audit modules
- backend-tenant
  - Implemented: auth (END_USER signup/login), users (basic), metadata, tenant DB resolver/caching
  - TODO (planned): clients, groups, roles, applications, sso, credential-vault, extension, audit

### Frontend (React)

Each portal should converge on:

```text
src/
|- pages/
|  |- superadmin/
|  |- tenant-admin/
|  |- user/
|  `- client/
|- components/
|  |- ui/ (reusable: Button, Input, Modal, Table, Dropdown, FilterBar)
|  `- layout/
|- services/
|  `- api/
|- hooks/
|- redux/
|- utils/
`- App.tsx
```

Status in this repo:

- frontend-superadmin
  - Added: src/services/api (wrapper around backend calls)
- frontend-tenant
  - Added: src/services/api and reusable UI components (Dropdown, FilterBar)
  - Dashboard now reads applications list via API wrapper

## Prisma Schemas

Authoritative schemas in repo root:

- schema-superadmin.prisma (master DB)
- schema-tenant.prisma (tenant DB)

Backends should keep their local prisma/schema.prisma in sync with these.

## Read Replica Support (Tenant)

Not enabled yet, but the structure is prepared:

- TenantPrismaService supports a future dbUrlRead option.
- Next step is to store a replica URL in master DB and return it from /tenants/resolve/:subdomain,
  then route read-only queries through getReadClient() and writes through getWriteClient().

## Progress Notes (Implemented)

- Super Admin wireframe auth flows now exist in backend-superadmin: /auth/login (optional OTP), /auth/verify-otp, /auth/forgot-password, /auth/verify-reset-otp, /auth/reset-password.
- Tenant frontend migrated to Redux Toolkit (state under src/redux).


