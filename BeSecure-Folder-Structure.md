# **BeSecure SSO Platform**

# **Complete Implementation & Engineering Architecture**

---

# **1. Platform Overview**

BeSecure is a **multi-tenant SaaS Single Sign-On (SSO) platform** that allows organizations (tenants) to securely manage authentication, credentials, and application access for employees and external clients.

The system provides centralized authentication through standard protocols including:

* **SAML 2.0**
* **OAuth2**
* **OpenID Connect (OIDC)**
* **WS-Federation**

The platform also integrates a **secure credential vault and browser extension** that enables secure autofill and domain enforcement.

---

# **2. Actors & Roles**

## **2.1 Super Admin (SaaS Owner)**

Super Admin manages the overall SaaS platform.

Responsibilities:
* Tenant management
* Subscription plans
* Billing
* Tenant activation/deactivation
* Global audit logs
* Monitoring usage

---

## **2.2 Tenant Admin**

Tenant Admin manages organization resources.

Responsibilities:
* Manage Users
* Manage Clients
* Manage Groups
* Manage Roles
* Manage Applications
* Configure SSO
* Configure extension policies
* Monitor activity logs

---

## **2.3 Tenant Users (Employees)**

Employees inside tenant organization.

Capabilities:
* Access assigned applications
* Launch SSO login
* Manage personal settings
* View activity logs

---

## **2.4 Tenant Clients**

External users or partners.

Capabilities:
* Access applications assigned to them
* Configure credentials for apps
* Use extension for login

---

# **3. Core Platform Modules**

## **3.1 Super Admin Panel**

Features:
* Tenant Management
* Plan Management
* Billing Management
* Tenant Monitoring
* Global Logs
* Support Access
* System Analytics

---

## **3.2 Tenant Admin Portal**

Features:
* User Management
* Client Management
* Group Management
* Role Management
* Application Management
* SSO Configuration
* Credential Vault Policies
* Extension Settings
* Security Policies

---

## **3.3 User Portal**

Features:
* My Applications Dashboard
* Favorite Apps
* Application Launch
* Activity Logs
* Profile Management

---

## **3.4 Client Portal**

Features:
* Configure Application Credentials
* Application Access
* Credential History
* Profile Settings

---

## **3.5 Browser Extension**

Supported browsers:
* Chrome
* Firefox
* Safari

Responsibilities:
1. Prevent browser password saving
2. Store credentials in extension vault
3. Enforce domain access policies
4. Launch SSO flows
5. Autofill login forms
6. Sync credentials with backend

---

# **4. Technology Stack**

## **Backend**

NestJS (Node.js)

Capabilities:
* API services
* SSO protocol handlers
* credential vault
* tenant management
* extension APIs

---

## **Frontend**

React + TypeScript

Interfaces:
* Super Admin Dashboard
* Tenant Admin Dashboard
* User Portal
* Client Portal

---

## **Database**

PostgreSQL

Architecture:
* Separate database per tenant

---

## **Cache**

Redis

Used for:
* Session cache
* Rate limiting
* Queue jobs

---

## **Message Queue**

RabbitMQ (Redis based)

Used for:
* Background jobs
* Email notifications
* Scheduled tasks

---

## **Infrastructure**

AWS

Services used:
* EC2
* RDS PostgreSQL
* ElastiCache Redis
* S3
* CloudFront
* SES
* CloudWatch

---

# **5. High Level Architecture**

System Components:

Frontend (React)
â†“
API Gateway (NestJS)
â†“
Micro Modules:
* Auth Service
* Tenant Service
* User Service
* Client Service
* Application Service
* Credential Vault Service
* SSO Service
* Extension Service
* Audit Service
â†“
PostgreSQL Databases
â†“
Redis Cache

---

# **6. Multi Tenant Architecture**

The system uses **database-per-tenant architecture**.

## **SaaS Master Database**

Stores global information.

Tables:
* tenants
* subscription_plans
* subscriptions
* invoices
* super_admin_users
* global_audit_logs

---

## **Tenant Databases**

Each tenant has its own database.
Schema is identical across tenants.
Users and clients share same tables and are differentiated by:
* roles
* groups

---

Example Tables:
* users
* groups
* roles
* group_users
* role_permissions
* applications
* application_protocols
* application_assignments
* credentials_vault
* credential_history
* audit_logs
* extension_policies

---

# **7. Backend Architecture (NestJS)**

Backend folder structure:

```text
backend/
â”œ src/
â”‚
â”œ modules/
â”‚   â”œ auth
â”‚   â”œ tenants
â”‚   â”œ users
â”‚   â”œ clients
â”‚   â”œ groups
â”‚   â”œ roles
â”‚   â”œ applications
â”‚   â”œ sso
â”‚   â”œ credential-vault
â”‚   â”œ extension
â”‚   â”œ audit
â”‚   â”œ notifications
â”‚
â”œ database/
â”‚   â”œ tenant-connection-manager
â”‚   â”œ migrations
â”‚
â”œ security/
â”‚   â”œ encryption
â”‚   â”œ jwt
â”‚   â”œ two-factor
â”‚
â”œ jobs/
â”‚   â”œ subscription-jobs
â”‚   â”œ notification-jobs
â”‚   â”œ cleanup-jobs
â”‚
â”” common/
```

---

# **8. Frontend Architecture (React)**

Frontend structure:

```text
frontend/
â”œ src/
â”‚
â”œ pages/
â”‚
â”‚   superadmin/
â”‚     tenants
â”‚     plans
â”‚     billing
â”‚     reports
â”‚
â”‚   tenant-admin/
â”‚     dashboard
â”‚     users
â”‚     clients
â”‚     groups
â”‚     roles
â”‚     applications
â”‚     logs
â”‚     settings
â”‚
â”‚   user/
â”‚     dashboard
â”‚     my-apps
â”‚     logs
â”‚     profile
â”‚
â”‚   client/
â”‚     dashboard
â”‚     applications
â”‚     credentials
â”‚
â”œ components
â”œ layouts
â”œ store
â”œ hooks
â”” utils
```

---

# **9. Browser Extension Architecture**

Extension folder structure:

```text
extension/
â”œ manifest.json
â”œ background/
â”‚   background.ts
â”œ content-scripts/
â”‚   autofill.ts
â”œ popup/
â”‚   popup.tsx
â”œ options/
â”‚   settings.tsx
â”œ vault/
â”‚   credentialManager.ts
â”œ policy/
â”‚   domainPolicy.ts
â”œ sso/
â”‚   ssoLauncher.ts
â”” api/
    backendClient.ts
```

---

# **10. Credential Vault Architecture**

Credentials stored securely.

Security model:
* AES-256 encryption
* Keys stored securely
* Decryption only in runtime
* Access logged

Extension fetches credentials through secure API.

---

# **11. SSO Protocol Support**

Supported protocols:
* SAML 2.0
* OAuth2
* OpenID Connect
* WS Federation

Application configuration includes:
* protocol type
* metadata
* client id
* client secret
* redirect URLs
* certificate keys

---

# **12. Extension Policy Settings**

Tenant admins configure extension rules.

Policies:
* Disable browser password manager
* Allow domain list
* Block domain list
* Session timeout
* Force extension login
* Credential vault usage
* SSO auto redirect

---

# **13. Docker Project Structure**

```text
project-root/
â”œ backend/
â”œ frontend/
â”œ extension/
â”œ docker/
â”‚   backend.Dockerfile
â”‚   frontend.Dockerfile
â”‚   nginx.conf
â”‚   docker-compose.yml
â”” scripts/
```

---

# **14. Docker Services**

Docker compose runs:
* Backend (NestJS)
* Frontend (React)
* PostgreSQL
* Redis
* Nginx Reverse Proxy

---

# **15. AWS Deployment Architecture**

Deployment architecture:

Route53
â†“
CloudFront
â†“
Application Load Balancer
â†“
EC2 Instances (Docker Containers)

Inside EC2:
NestJS Backend
React Frontend
â†“
RDS PostgreSQL
â†“
ElastiCache Redis
â†“
S3 Storage
â†“
SES Email Service
â†“
CloudWatch Logging

---

# **16. Security Architecture**

Security mechanisms include:
* AES-256 encryption for vault
* JWT authentication
* Role based access control
* Two-factor authentication
* IP restrictions
* Country restrictions
* Audit logging
* Suspicious login detection
* Extension policy enforcement

---

# **17. Logging & Monitoring**

Logs captured:
* Login events
* SSO launches
* Credential access
* Policy violations
* User actions

Exports available:
* CSV
* Excel
* PDF

---

# **18. Background Jobs**

Scheduled jobs include:
* Subscription expiration checks
* Tenant suspension
* Audit cleanup
* Notification triggers
* Security alerts

---

# **19. CI/CD Pipeline**

Pipeline stages:
1. Developer commit
2. Run automated tests
3. Build Docker images
4. Push images to AWS ECR
5. Deploy containers to EC2
6. Restart services

---

# **20. Extension Security Workflow**

Extension startup:
1. Extension authenticates with backend
2. Fetch tenant policies
3. Sync credential vault
4. Monitor active browser tabs
5. Enforce domain rules
6. Autofill credentials
7. Trigger SSO when required

---

# **21. Database Architecture**

## **21.1. Master SaaS Database**

This is the **main database your NestJS app connects to at startup**.

It stores:
* tenants
* subscription plans
* billing
* tenant database connection info

Example table: `tenants`

| id | name | db_name | db_host | db_port | db_user | db_password | status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | companyA | tenant_companyA | <TENANT_DB_HOST> | 5432 | <TENANT_DB_USER> | ****** | active |

This DB tells the system **which database belongs to which tenant**.

---

## **21.2. Tenant Databases**

Each tenant has its **own PostgreSQL database**.

Example:
* `tenant_companyA`
* `tenant_companyB`
* `tenant_companyC`

Each contains same schema:
* users
* clients
* groups
* roles
* applications
* credentials_vault
* audit_logs
* extension_policies

---

## **21.3. How Request Flow Works**

Example request:

User logs in: `https://tenantA.yourdomain.com/login`

Flow:
1. Request
2. Backend
3. Identify Tenant (from domain / header / token)
4. Query SaaS Master DB
5. Fetch tenant DB config
6. Create / reuse tenant DB connection
7. Run queries on tenant DB

---

## **21.4. Tenant Identification Methods**

Common methods:

### **Subdomain**
* `tenantA.app.com`
* `tenantB.app.com`

---
