-- CreateEnum
CREATE TYPE "user_type_enum" AS ENUM ('ADMIN', 'CLIENT_USER', 'END_USER', 'MANAGER');

-- CreateEnum
CREATE TYPE "session_type_enum" AS ENUM ('WEB', 'MOBILE', 'API');

-- CreateEnum
CREATE TYPE "session_status_enum" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "mfa_method_type_enum" AS ENUM ('SMS', 'EMAIL_OTP', 'TOTP', 'PUSH', 'WEBAUTHN');

-- CreateEnum
CREATE TYPE "mfa_enforcement_level_enum" AS ENUM ('REQUIRED', 'CONDITIONAL');

-- CreateEnum
CREATE TYPE "role_status_enum" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "group_status_enum" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "application_type_enum" AS ENUM ('SSO', 'VAULT');

-- CreateEnum
CREATE TYPE "protocol_enum" AS ENUM ('SAML', 'OIDC', 'WS_FED', 'OAUTH');

-- CreateEnum
CREATE TYPE "provisioning_type_enum" AS ENUM ('MANUAL', 'AUTOMATIC');

-- CreateEnum
CREATE TYPE "saml_name_id_format_enum" AS ENUM ('EMAIL', 'UNSPECIFIED', 'X509_SUBJECT', 'WINDOWS_DOMAIN_QUALIFIED_NAME', 'KERBEROS', 'ENTITY', 'PERSISTENT', 'TRANSIENT');

-- CreateEnum
CREATE TYPE "token_type_enum" AS ENUM ('SAML2', 'JWT');

-- CreateEnum
CREATE TYPE "grant_type_enum" AS ENUM ('AUTHORIZATION_CODE', 'CLIENT_CREDENTIALS', 'REFRESH_TOKEN', 'PASSWORD', 'IMPLICIT');

-- CreateEnum
CREATE TYPE "frequency_enum" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "first_name" VARCHAR(255) NOT NULL,
    "last_name" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(255) NOT NULL,
    "login_name" VARCHAR(255),
    "user_type" "user_type_enum",
    "email" VARCHAR(255) NOT NULL,
    "phone_number" VARCHAR(255) NOT NULL,
    "country_code" VARCHAR(255) NOT NULL,
    "dob" DATE,
    "employee_id" UUID NOT NULL,
    "department_id" UUID,
    "group_id" UUID,
    "role_id" UUID,
    "city" VARCHAR(255) NOT NULL,
    "country" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "timezone" VARCHAR(255) DEFAULT 'UTC',
    "password_hash" VARCHAR(255) NOT NULL,
    "is_2fa_enabled" BOOLEAN DEFAULT false,
    "status" BOOLEAN DEFAULT true,
    "last_login" TIMESTAMP(3),
    "forgot_password_token" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "token_hash" VARCHAR(255),
    "session_type" "session_type_enum",
    "ip_address" VARCHAR(255) NOT NULL,
    "browser_info" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "is_revoked" BOOLEAN DEFAULT false,
    "revoked_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "status" "session_status_enum" NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "password_history" (
    "id" UUID NOT NULL,
    "tenant_password_config_id" UUID,
    "user_id" UUID NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "status" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "password_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_password_configs" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "password_min_length" INTEGER NOT NULL DEFAULT 8,
    "password_expiry_days" INTEGER NOT NULL DEFAULT 90,
    "allowed_special_characters" BOOLEAN,
    "password_history_count" INTEGER NOT NULL,
    "require_uppercase_letter" BOOLEAN,
    "require_lowercase_letter" BOOLEAN,
    "max_failed_attempts" INTEGER NOT NULL,
    "require_number" BOOLEAN,
    "require_special_character" BOOLEAN,
    "lockout_duration" INTEGER NOT NULL,
    "block_common_password" BOOLEAN,
    "disallow_username" BOOLEAN,
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "tenant_password_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_general_configs" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "two_fa_disable" BOOLEAN,
    "subscription_notification_duration" TEXT,
    "subscription_email_notification" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "tenant_general_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_group_mapping" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "group_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "user_group_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_mfa_configs" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "policy_name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "method_type" "mfa_method_type_enum" NOT NULL,
    "provider" VARCHAR(255) NOT NULL,
    "is_method_enabled" BOOLEAN DEFAULT true,
    "enforcement_level" "mfa_enforcement_level_enum" NOT NULL,
    "device_trust_required" BOOLEAN DEFAULT false,
    "session_timeout_minutes" INTEGER DEFAULT 30,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "user_mfa_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_types" (
    "role_type_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "role_types_pkey" PRIMARY KEY ("role_type_id")
);

-- CreateTable
CREATE TABLE "roles" (
    "role_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "role_type_id" UUID NOT NULL,
    "role_type_name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "assigned_users" INTEGER DEFAULT 0,
    "assigned_groups" INTEGER DEFAULT 0,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("role_id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "module_name" VARCHAR(255) NOT NULL,
    "permission_type" TEXT NOT NULL,
    "permission_level" TEXT NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "module_names" (
    "id" UUID NOT NULL,
    "parent_module_id" UUID NOT NULL DEFAULT '00000000-0000-0000-0000-000000000000',
    "child_module_id" UUID NOT NULL DEFAULT '00000000-0000-0000-0000-000000000001',
    "name" VARCHAR(255) NOT NULL,
    "permission_level" TEXT NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "module_names_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "group_types" (
    "group_type_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "status" "group_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "group_types_pkey" PRIMARY KEY ("group_type_id")
);

-- CreateTable
CREATE TABLE "groups" (
    "group_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "group_type_id" UUID NOT NULL,
    "group_type_name" VARCHAR(255) NOT NULL,
    "assign_users" INTEGER DEFAULT 0,
    "status" "group_status_enum",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "groups_pkey" PRIMARY KEY ("group_id")
);

-- CreateTable
CREATE TABLE "departments" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "department_name" VARCHAR(255) NOT NULL,
    "department_code" VARCHAR(255),
    "description" VARCHAR(255) NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "applications" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "application_name" VARCHAR(255) NOT NULL,
    "application_type" "application_type_enum" NOT NULL,
    "application_url" VARCHAR(255) NOT NULL,
    "application_icon" BYTEA NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "protocol" "protocol_enum" NOT NULL,
    "group_id" UUID NOT NULL,
    "config" JSONB NOT NULL,
    "department_id" UUID NOT NULL,
    "redirect_url" VARCHAR(255) NOT NULL,
    "client_id" VARCHAR(255) NOT NULL,
    "client_secret" VARCHAR(255) NOT NULL,
    "encryption_certificate" VARCHAR(255) NOT NULL,
    "is_favorite" BOOLEAN DEFAULT false,
    "status" "role_status_enum" NOT NULL,
    "mfa_enabled" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "application_whitelist_ip" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "application_id" UUID NOT NULL,
    "ip" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "application_whitelist_ip_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "group_application_mapping" (
    "id" UUID NOT NULL,
    "group_id" UUID NOT NULL,
    "app_id" UUID NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "group_application_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "help_and_support" (
    "ticket_id" UUID NOT NULL,
    "ticket_code" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone_number" VARCHAR(255) NOT NULL,
    "requested_by" VARCHAR(255) NOT NULL,
    "requested_user_type" TEXT NOT NULL,
    "requester_user_id" UUID NOT NULL,
    "document_upload" BYTEA NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "help_and_support_pkey" PRIMARY KEY ("ticket_id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "audit_log_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "actor_name" VARCHAR(255) NOT NULL,
    "role" VARCHAR(255) NOT NULL,
    "group_id" UUID NOT NULL,
    "department_id" UUID NOT NULL,
    "module" VARCHAR(255) NOT NULL,
    "target_object" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "ip_address" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "browser" TEXT,
    "device_type" TEXT,
    "os" TEXT,
    "status" TEXT NOT NULL,
    "last_login" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("audit_log_id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "notification_id" UUID NOT NULL,
    "notification_type" TEXT,
    "user_id" UUID,
    "tenant_id" UUID,
    "tenant_name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "is_read" BOOLEAN DEFAULT false,
    "is_archive" BOOLEAN DEFAULT true,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("notification_id")
);

-- CreateTable
CREATE TABLE "email_templates" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "subject" VARCHAR(255) NOT NULL,
    "email_to" VARCHAR(255) NOT NULL,
    "email_cc" TEXT,
    "email_bcc" TEXT,
    "description" TEXT NOT NULL,
    "status" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "email_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "report_scheduler" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "filters" JSONB,
    "date_range" TIMESTAMP(3) NOT NULL,
    "frequency" "frequency_enum" NOT NULL,
    "schedule_time" TIMESTAMP(3) NOT NULL,
    "email_template_id" UUID NOT NULL,
    "last_run" TIMESTAMP(3),
    "next_run" TIMESTAMP(3),
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "report_scheduler_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "domains" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "domain_name" VARCHAR(255) NOT NULL,
    "verified" BOOLEAN,
    "status" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "domains_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "domain_grp_dpt_app_mapping" (
    "id" UUID NOT NULL,
    "domain_id" UUID NOT NULL,
    "group_id" UUID,
    "department_id" UUID,
    "app_id" UUID,
    "assigned_by" UUID NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "domain_grp_dpt_app_mapping_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "policies" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "type" TEXT NOT NULL,
    "status" "role_status_enum" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "policies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "account_lockout_history" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "failed_attempt_count" INTEGER NOT NULL,
    "last_failed_at" TIMESTAMP(3),
    "lockout_duration" INTEGER,
    "locked_at" TIMESTAMP(3),
    "unlock_at" TIMESTAMP(3),
    "lockout_reason" TEXT,
    "metadata" JSONB,
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "account_lockout_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "security_alerts" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "alert_type" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "resolved_at" TIMESTAMP(3),
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "security_alerts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "directory_integration" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "directory_name" VARCHAR(255) NOT NULL,
    "directory_type" TEXT NOT NULL,
    "provisioning_mode" TEXT NOT NULL,
    "primary_domain" TEXT,
    "username" TEXT,
    "is_default" BOOLEAN DEFAULT false,
    "mfa_enforcement" TEXT,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "directory_integration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "client_users" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "first_name" VARCHAR(255) NOT NULL,
    "last_name" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone_number" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "is_2fa_enabled" BOOLEAN DEFAULT false,
    "status" BOOLEAN DEFAULT true,
    "forgot_password_token" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "client_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "client_mfa_configs" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "policy_name" VARCHAR(255) NOT NULL,
    "method_type" TEXT NOT NULL,
    "is_method_enabled" BOOLEAN DEFAULT true,
    "enforcement_level" TEXT NOT NULL,
    "device_trust_required" BOOLEAN DEFAULT false,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "client_mfa_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "client_audit_logs" (
    "audit_log_id" UUID NOT NULL,
    "client_user_id" UUID NOT NULL,
    "actor_name" VARCHAR(255) NOT NULL,
    "role" VARCHAR(255) NOT NULL,
    "group_id" UUID NOT NULL,
    "department_id" UUID NOT NULL,
    "module" VARCHAR(255) NOT NULL,
    "target_object" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "ip_address" VARCHAR(255) NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,

    CONSTRAINT "client_audit_logs_pkey" PRIMARY KEY ("audit_log_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_login_name_key" ON "users"("login_name");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_forgot_password_token_key" ON "users"("forgot_password_token");

-- CreateIndex
CREATE INDEX "users_full_name_idx" ON "users"("full_name");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_login_name_idx" ON "users"("login_name");

-- CreateIndex
CREATE INDEX "users_status_idx" ON "users"("status");

-- CreateIndex
CREATE INDEX "users_last_login_idx" ON "users"("last_login");

-- CreateIndex
CREATE INDEX "users_created_at_idx" ON "users"("created_at");

-- CreateIndex
CREATE INDEX "users_created_by_idx" ON "users"("created_by");

-- CreateIndex
CREATE INDEX "users_modified_by_idx" ON "users"("modified_by");

-- CreateIndex
CREATE INDEX "users_status_last_login_idx" ON "users"("status", "last_login");

-- CreateIndex
CREATE INDEX "users_email_status_idx" ON "users"("email", "status");

-- CreateIndex
CREATE INDEX "users_created_by_created_at_idx" ON "users"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "users_user_type_status_idx" ON "users"("user_type", "status");

-- CreateIndex
CREATE INDEX "users_role_id_status_idx" ON "users"("role_id", "status");

-- CreateIndex
CREATE INDEX "users_group_id_status_idx" ON "users"("group_id", "status");

-- CreateIndex
CREATE INDEX "users_department_id_status_idx" ON "users"("department_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_token_hash_key" ON "sessions"("token_hash");

-- CreateIndex
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");

-- CreateIndex
CREATE INDEX "sessions_token_hash_idx" ON "sessions"("token_hash");

-- CreateIndex
CREATE INDEX "sessions_session_type_idx" ON "sessions"("session_type");

-- CreateIndex
CREATE INDEX "sessions_ip_address_idx" ON "sessions"("ip_address");

-- CreateIndex
CREATE INDEX "sessions_status_idx" ON "sessions"("status");

-- CreateIndex
CREATE INDEX "sessions_expires_at_idx" ON "sessions"("expires_at");

-- CreateIndex
CREATE INDEX "sessions_created_at_idx" ON "sessions"("created_at");

-- CreateIndex
CREATE INDEX "sessions_user_id_status_expires_at_idx" ON "sessions"("user_id", "status", "expires_at");

-- CreateIndex
CREATE INDEX "sessions_user_id_created_at_idx" ON "sessions"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "sessions_ip_address_status_idx" ON "sessions"("ip_address", "status");

-- CreateIndex
CREATE INDEX "sessions_created_by_created_at_idx" ON "sessions"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "password_history_user_id_idx" ON "password_history"("user_id");

-- CreateIndex
CREATE INDEX "password_history_tenant_password_config_id_idx" ON "password_history"("tenant_password_config_id");

-- CreateIndex
CREATE INDEX "password_history_user_id_created_at_idx" ON "password_history"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "password_history_tenant_password_config_id_user_id_status_idx" ON "password_history"("tenant_password_config_id", "user_id", "status");

-- CreateIndex
CREATE INDEX "password_history_created_by_created_at_idx" ON "password_history"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "password_history_modified_by_modified_at_idx" ON "password_history"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "tenant_password_configs_tenant_id_idx" ON "tenant_password_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_password_configs_password_history_count_idx" ON "tenant_password_configs"("password_history_count");

-- CreateIndex
CREATE INDEX "tenant_password_configs_max_failed_attempts_idx" ON "tenant_password_configs"("max_failed_attempts");

-- CreateIndex
CREATE INDEX "tenant_password_configs_lockout_duration_idx" ON "tenant_password_configs"("lockout_duration");

-- CreateIndex
CREATE INDEX "tenant_password_configs_tenant_id_status_idx" ON "tenant_password_configs"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "tenant_password_configs_created_by_created_at_idx" ON "tenant_password_configs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenant_password_configs_modified_by_modified_at_idx" ON "tenant_password_configs"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "tenant_general_configs_tenant_id_idx" ON "tenant_general_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_general_configs_tenant_id_two_fa_disable_idx" ON "tenant_general_configs"("tenant_id", "two_fa_disable");

-- CreateIndex
CREATE INDEX "tenant_general_configs_created_by_created_at_idx" ON "tenant_general_configs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenant_general_configs_modified_by_modified_at_idx" ON "tenant_general_configs"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "user_group_mapping_user_id_idx" ON "user_group_mapping"("user_id");

-- CreateIndex
CREATE INDEX "user_group_mapping_group_id_idx" ON "user_group_mapping"("group_id");

-- CreateIndex
CREATE INDEX "user_group_mapping_user_id_group_id_idx" ON "user_group_mapping"("user_id", "group_id");

-- CreateIndex
CREATE INDEX "user_group_mapping_group_id_user_id_idx" ON "user_group_mapping"("group_id", "user_id");

-- CreateIndex
CREATE INDEX "user_group_mapping_created_by_created_at_idx" ON "user_group_mapping"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "user_group_mapping_modified_by_modified_at_idx" ON "user_group_mapping"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "user_mfa_configs_user_id_idx" ON "user_mfa_configs"("user_id");

-- CreateIndex
CREATE INDEX "user_mfa_configs_tenant_id_idx" ON "user_mfa_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "user_mfa_configs_policy_name_idx" ON "user_mfa_configs"("policy_name");

-- CreateIndex
CREATE INDEX "user_mfa_configs_method_type_idx" ON "user_mfa_configs"("method_type");

-- CreateIndex
CREATE INDEX "user_mfa_configs_user_id_tenant_id_status_idx" ON "user_mfa_configs"("user_id", "tenant_id", "status");

-- CreateIndex
CREATE INDEX "user_mfa_configs_tenant_id_method_type_enforcement_level_idx" ON "user_mfa_configs"("tenant_id", "method_type", "enforcement_level");

-- CreateIndex
CREATE INDEX "user_mfa_configs_created_by_created_at_idx" ON "user_mfa_configs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "user_mfa_configs_modified_by_modified_at_idx" ON "user_mfa_configs"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "role_types_name_key" ON "role_types"("name");

-- CreateIndex
CREATE INDEX "role_types_name_idx" ON "role_types"("name");

-- CreateIndex
CREATE INDEX "role_types_status_idx" ON "role_types"("status");

-- CreateIndex
CREATE INDEX "role_types_status_name_idx" ON "role_types"("status", "name");

-- CreateIndex
CREATE INDEX "role_types_created_by_created_at_idx" ON "role_types"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "role_types_modified_by_modified_at_idx" ON "role_types"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "roles_name_key" ON "roles"("name");

-- CreateIndex
CREATE INDEX "roles_name_idx" ON "roles"("name");

-- CreateIndex
CREATE INDEX "roles_role_type_id_idx" ON "roles"("role_type_id");

-- CreateIndex
CREATE INDEX "roles_status_idx" ON "roles"("status");

-- CreateIndex
CREATE INDEX "roles_role_type_id_status_idx" ON "roles"("role_type_id", "status");

-- CreateIndex
CREATE INDEX "roles_status_assigned_users_idx" ON "roles"("status", "assigned_users");

-- CreateIndex
CREATE INDEX "roles_created_by_created_at_idx" ON "roles"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "roles_modified_by_modified_at_idx" ON "roles"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "role_permissions_role_id_idx" ON "role_permissions"("role_id");

-- CreateIndex
CREATE INDEX "role_permissions_module_name_idx" ON "role_permissions"("module_name");

-- CreateIndex
CREATE INDEX "role_permissions_permission_level_idx" ON "role_permissions"("permission_level");

-- CreateIndex
CREATE INDEX "role_permissions_status_idx" ON "role_permissions"("status");

-- CreateIndex
CREATE INDEX "role_permissions_role_id_module_name_status_idx" ON "role_permissions"("role_id", "module_name", "status");

-- CreateIndex
CREATE INDEX "role_permissions_module_name_permission_level_idx" ON "role_permissions"("module_name", "permission_level");

-- CreateIndex
CREATE INDEX "role_permissions_created_by_created_at_idx" ON "role_permissions"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "role_permissions_modified_by_modified_at_idx" ON "role_permissions"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "module_names_name_key" ON "module_names"("name");

-- CreateIndex
CREATE INDEX "module_names_parent_module_id_idx" ON "module_names"("parent_module_id");

-- CreateIndex
CREATE INDEX "module_names_child_module_id_idx" ON "module_names"("child_module_id");

-- CreateIndex
CREATE INDEX "module_names_name_idx" ON "module_names"("name");

-- CreateIndex
CREATE INDEX "module_names_permission_level_idx" ON "module_names"("permission_level");

-- CreateIndex
CREATE INDEX "module_names_status_idx" ON "module_names"("status");

-- CreateIndex
CREATE INDEX "module_names_parent_module_id_child_module_id_status_idx" ON "module_names"("parent_module_id", "child_module_id", "status");

-- CreateIndex
CREATE INDEX "module_names_name_permission_level_idx" ON "module_names"("name", "permission_level");

-- CreateIndex
CREATE INDEX "module_names_created_by_created_at_idx" ON "module_names"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "module_names_modified_by_modified_at_idx" ON "module_names"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "group_types_name_key" ON "group_types"("name");

-- CreateIndex
CREATE INDEX "group_types_name_idx" ON "group_types"("name");

-- CreateIndex
CREATE INDEX "group_types_status_idx" ON "group_types"("status");

-- CreateIndex
CREATE INDEX "group_types_status_name_idx" ON "group_types"("status", "name");

-- CreateIndex
CREATE INDEX "group_types_created_by_created_at_idx" ON "group_types"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "group_types_modified_by_modified_at_idx" ON "group_types"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "groups_name_key" ON "groups"("name");

-- CreateIndex
CREATE INDEX "groups_name_idx" ON "groups"("name");

-- CreateIndex
CREATE INDEX "groups_group_type_id_idx" ON "groups"("group_type_id");

-- CreateIndex
CREATE INDEX "groups_status_idx" ON "groups"("status");

-- CreateIndex
CREATE INDEX "groups_group_type_id_status_idx" ON "groups"("group_type_id", "status");

-- CreateIndex
CREATE INDEX "groups_status_assign_users_idx" ON "groups"("status", "assign_users");

-- CreateIndex
CREATE INDEX "groups_created_by_created_at_idx" ON "groups"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "groups_modified_by_modified_at_idx" ON "groups"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "departments_department_code_key" ON "departments"("department_code");

-- CreateIndex
CREATE INDEX "departments_user_id_idx" ON "departments"("user_id");

-- CreateIndex
CREATE INDEX "departments_tenant_id_idx" ON "departments"("tenant_id");

-- CreateIndex
CREATE INDEX "departments_department_name_idx" ON "departments"("department_name");

-- CreateIndex
CREATE INDEX "departments_department_code_idx" ON "departments"("department_code");

-- CreateIndex
CREATE INDEX "departments_status_idx" ON "departments"("status");

-- CreateIndex
CREATE INDEX "departments_tenant_id_status_idx" ON "departments"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "departments_status_department_name_idx" ON "departments"("status", "department_name");

-- CreateIndex
CREATE INDEX "departments_created_by_created_at_idx" ON "departments"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "departments_modified_by_modified_at_idx" ON "departments"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "applications_user_id_idx" ON "applications"("user_id");

-- CreateIndex
CREATE INDEX "applications_tenant_id_idx" ON "applications"("tenant_id");

-- CreateIndex
CREATE INDEX "applications_application_name_idx" ON "applications"("application_name");

-- CreateIndex
CREATE INDEX "applications_application_type_idx" ON "applications"("application_type");

-- CreateIndex
CREATE INDEX "applications_protocol_idx" ON "applications"("protocol");

-- CreateIndex
CREATE INDEX "applications_group_id_idx" ON "applications"("group_id");

-- CreateIndex
CREATE INDEX "applications_department_id_idx" ON "applications"("department_id");

-- CreateIndex
CREATE INDEX "applications_client_id_idx" ON "applications"("client_id");

-- CreateIndex
CREATE INDEX "applications_status_idx" ON "applications"("status");

-- CreateIndex
CREATE INDEX "applications_tenant_id_status_idx" ON "applications"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "applications_user_id_status_idx" ON "applications"("user_id", "status");

-- CreateIndex
CREATE INDEX "applications_group_id_status_idx" ON "applications"("group_id", "status");

-- CreateIndex
CREATE INDEX "applications_department_id_status_idx" ON "applications"("department_id", "status");

-- CreateIndex
CREATE INDEX "applications_protocol_status_idx" ON "applications"("protocol", "status");

-- CreateIndex
CREATE INDEX "applications_created_by_created_at_idx" ON "applications"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "applications_modified_by_modified_at_idx" ON "applications"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_tenant_id_idx" ON "application_whitelist_ip"("tenant_id");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_application_id_idx" ON "application_whitelist_ip"("application_id");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_ip_idx" ON "application_whitelist_ip"("ip");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_status_idx" ON "application_whitelist_ip"("status");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_tenant_id_application_id_status_idx" ON "application_whitelist_ip"("tenant_id", "application_id", "status");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_application_id_ip_idx" ON "application_whitelist_ip"("application_id", "ip");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_created_by_created_at_idx" ON "application_whitelist_ip"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "application_whitelist_ip_modified_by_modified_at_idx" ON "application_whitelist_ip"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "group_application_mapping_group_id_idx" ON "group_application_mapping"("group_id");

-- CreateIndex
CREATE INDEX "group_application_mapping_app_id_idx" ON "group_application_mapping"("app_id");

-- CreateIndex
CREATE INDEX "group_application_mapping_status_idx" ON "group_application_mapping"("status");

-- CreateIndex
CREATE INDEX "group_application_mapping_group_id_app_id_status_idx" ON "group_application_mapping"("group_id", "app_id", "status");

-- CreateIndex
CREATE INDEX "group_application_mapping_app_id_group_id_idx" ON "group_application_mapping"("app_id", "group_id");

-- CreateIndex
CREATE INDEX "group_application_mapping_created_by_created_at_idx" ON "group_application_mapping"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "group_application_mapping_modified_by_modified_at_idx" ON "group_application_mapping"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "help_and_support_ticket_id_idx" ON "help_and_support"("ticket_id");

-- CreateIndex
CREATE INDEX "help_and_support_email_idx" ON "help_and_support"("email");

-- CreateIndex
CREATE INDEX "help_and_support_requested_by_idx" ON "help_and_support"("requested_by");

-- CreateIndex
CREATE INDEX "help_and_support_requester_user_id_idx" ON "help_and_support"("requester_user_id");

-- CreateIndex
CREATE INDEX "help_and_support_requester_user_id_date_idx" ON "help_and_support"("requester_user_id", "date");

-- CreateIndex
CREATE INDEX "help_and_support_email_date_idx" ON "help_and_support"("email", "date");

-- CreateIndex
CREATE INDEX "audit_logs_audit_log_id_idx" ON "audit_logs"("audit_log_id");

-- CreateIndex
CREATE INDEX "audit_logs_user_id_idx" ON "audit_logs"("user_id");

-- CreateIndex
CREATE INDEX "audit_logs_group_id_idx" ON "audit_logs"("group_id");

-- CreateIndex
CREATE INDEX "audit_logs_department_id_idx" ON "audit_logs"("department_id");

-- CreateIndex
CREATE INDEX "audit_logs_ip_address_idx" ON "audit_logs"("ip_address");

-- CreateIndex
CREATE INDEX "audit_logs_status_idx" ON "audit_logs"("status");

-- CreateIndex
CREATE INDEX "audit_logs_user_id_created_at_idx" ON "audit_logs"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_group_id_created_at_idx" ON "audit_logs"("group_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_department_id_created_at_idx" ON "audit_logs"("department_id", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_module_status_created_at_idx" ON "audit_logs"("module", "status", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_created_by_created_at_idx" ON "audit_logs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_ip_address_status_idx" ON "audit_logs"("ip_address", "status");

-- CreateIndex
CREATE INDEX "notifications_notification_id_idx" ON "notifications"("notification_id");

-- CreateIndex
CREATE INDEX "notifications_user_id_idx" ON "notifications"("user_id");

-- CreateIndex
CREATE INDEX "notifications_tenant_id_idx" ON "notifications"("tenant_id");

-- CreateIndex
CREATE INDEX "notifications_tenant_name_idx" ON "notifications"("tenant_name");

-- CreateIndex
CREATE INDEX "notifications_is_read_idx" ON "notifications"("is_read");

-- CreateIndex
CREATE INDEX "notifications_date_idx" ON "notifications"("date");

-- CreateIndex
CREATE INDEX "notifications_user_id_is_read_date_idx" ON "notifications"("user_id", "is_read", "date");

-- CreateIndex
CREATE INDEX "notifications_tenant_id_date_idx" ON "notifications"("tenant_id", "date");

-- CreateIndex
CREATE INDEX "notifications_notification_type_date_idx" ON "notifications"("notification_type", "date");

-- CreateIndex
CREATE INDEX "notifications_is_archive_date_idx" ON "notifications"("is_archive", "date");

-- CreateIndex
CREATE INDEX "email_templates_tenant_id_idx" ON "email_templates"("tenant_id");

-- CreateIndex
CREATE INDEX "email_templates_subject_idx" ON "email_templates"("subject");

-- CreateIndex
CREATE INDEX "email_templates_status_idx" ON "email_templates"("status");

-- CreateIndex
CREATE INDEX "email_templates_tenant_id_status_idx" ON "email_templates"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "email_templates_subject_status_idx" ON "email_templates"("subject", "status");

-- CreateIndex
CREATE INDEX "email_templates_created_by_created_at_idx" ON "email_templates"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "email_templates_modified_by_modified_at_idx" ON "email_templates"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "report_scheduler_user_id_idx" ON "report_scheduler"("user_id");

-- CreateIndex
CREATE INDEX "report_scheduler_tenant_id_idx" ON "report_scheduler"("tenant_id");

-- CreateIndex
CREATE INDEX "report_scheduler_date_range_idx" ON "report_scheduler"("date_range");

-- CreateIndex
CREATE INDEX "report_scheduler_frequency_idx" ON "report_scheduler"("frequency");

-- CreateIndex
CREATE INDEX "report_scheduler_next_run_idx" ON "report_scheduler"("next_run");

-- CreateIndex
CREATE INDEX "report_scheduler_status_idx" ON "report_scheduler"("status");

-- CreateIndex
CREATE INDEX "report_scheduler_tenant_id_status_next_run_idx" ON "report_scheduler"("tenant_id", "status", "next_run");

-- CreateIndex
CREATE INDEX "report_scheduler_user_id_frequency_idx" ON "report_scheduler"("user_id", "frequency");

-- CreateIndex
CREATE INDEX "report_scheduler_email_template_id_status_idx" ON "report_scheduler"("email_template_id", "status");

-- CreateIndex
CREATE INDEX "report_scheduler_created_by_created_at_idx" ON "report_scheduler"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "report_scheduler_modified_by_modified_at_idx" ON "report_scheduler"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "domains_domain_name_key" ON "domains"("domain_name");

-- CreateIndex
CREATE INDEX "domains_user_id_idx" ON "domains"("user_id");

-- CreateIndex
CREATE INDEX "domains_tenant_id_idx" ON "domains"("tenant_id");

-- CreateIndex
CREATE INDEX "domains_domain_name_idx" ON "domains"("domain_name");

-- CreateIndex
CREATE INDEX "domains_verified_idx" ON "domains"("verified");

-- CreateIndex
CREATE INDEX "domains_status_idx" ON "domains"("status");

-- CreateIndex
CREATE INDEX "domains_tenant_id_status_verified_idx" ON "domains"("tenant_id", "status", "verified");

-- CreateIndex
CREATE INDEX "domains_domain_name_status_idx" ON "domains"("domain_name", "status");

-- CreateIndex
CREATE INDEX "domains_created_by_created_at_idx" ON "domains"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "domains_modified_by_modified_at_idx" ON "domains"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_domain_id_idx" ON "domain_grp_dpt_app_mapping"("domain_id");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_group_id_idx" ON "domain_grp_dpt_app_mapping"("group_id");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_department_id_idx" ON "domain_grp_dpt_app_mapping"("department_id");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_app_id_idx" ON "domain_grp_dpt_app_mapping"("app_id");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_assigned_by_idx" ON "domain_grp_dpt_app_mapping"("assigned_by");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_status_idx" ON "domain_grp_dpt_app_mapping"("status");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_domain_id_status_idx" ON "domain_grp_dpt_app_mapping"("domain_id", "status");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_domain_id_group_id_status_idx" ON "domain_grp_dpt_app_mapping"("domain_id", "group_id", "status");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_domain_id_department_id_status_idx" ON "domain_grp_dpt_app_mapping"("domain_id", "department_id", "status");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_domain_id_app_id_status_idx" ON "domain_grp_dpt_app_mapping"("domain_id", "app_id", "status");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_assigned_by_created_at_idx" ON "domain_grp_dpt_app_mapping"("assigned_by", "created_at");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_created_by_created_at_idx" ON "domain_grp_dpt_app_mapping"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "domain_grp_dpt_app_mapping_modified_by_modified_at_idx" ON "domain_grp_dpt_app_mapping"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "policies_user_id_idx" ON "policies"("user_id");

-- CreateIndex
CREATE INDEX "policies_tenant_id_idx" ON "policies"("tenant_id");

-- CreateIndex
CREATE INDEX "policies_name_idx" ON "policies"("name");

-- CreateIndex
CREATE INDEX "policies_type_idx" ON "policies"("type");

-- CreateIndex
CREATE INDEX "policies_status_idx" ON "policies"("status");

-- CreateIndex
CREATE INDEX "policies_tenant_id_status_idx" ON "policies"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "policies_user_id_type_status_idx" ON "policies"("user_id", "type", "status");

-- CreateIndex
CREATE INDEX "policies_created_by_created_at_idx" ON "policies"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "policies_modified_by_modified_at_idx" ON "policies"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "account_lockout_history_user_id_idx" ON "account_lockout_history"("user_id");

-- CreateIndex
CREATE INDEX "account_lockout_history_tenant_id_idx" ON "account_lockout_history"("tenant_id");

-- CreateIndex
CREATE INDEX "account_lockout_history_failed_attempt_count_idx" ON "account_lockout_history"("failed_attempt_count");

-- CreateIndex
CREATE INDEX "account_lockout_history_locked_at_idx" ON "account_lockout_history"("locked_at");

-- CreateIndex
CREATE INDEX "account_lockout_history_status_idx" ON "account_lockout_history"("status");

-- CreateIndex
CREATE INDEX "account_lockout_history_user_id_status_locked_at_idx" ON "account_lockout_history"("user_id", "status", "locked_at");

-- CreateIndex
CREATE INDEX "account_lockout_history_tenant_id_status_idx" ON "account_lockout_history"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "account_lockout_history_created_by_created_at_idx" ON "account_lockout_history"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "account_lockout_history_modified_by_modified_at_idx" ON "account_lockout_history"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "security_alerts_user_id_idx" ON "security_alerts"("user_id");

-- CreateIndex
CREATE INDEX "security_alerts_tenant_id_idx" ON "security_alerts"("tenant_id");

-- CreateIndex
CREATE INDEX "security_alerts_alert_type_idx" ON "security_alerts"("alert_type");

-- CreateIndex
CREATE INDEX "security_alerts_severity_idx" ON "security_alerts"("severity");

-- CreateIndex
CREATE INDEX "security_alerts_status_idx" ON "security_alerts"("status");

-- CreateIndex
CREATE INDEX "security_alerts_tenant_id_status_severity_idx" ON "security_alerts"("tenant_id", "status", "severity");

-- CreateIndex
CREATE INDEX "security_alerts_user_id_alert_type_status_idx" ON "security_alerts"("user_id", "alert_type", "status");

-- CreateIndex
CREATE INDEX "security_alerts_created_by_created_at_idx" ON "security_alerts"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "security_alerts_modified_by_modified_at_idx" ON "security_alerts"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "directory_integration_user_id_idx" ON "directory_integration"("user_id");

-- CreateIndex
CREATE INDEX "directory_integration_tenant_id_idx" ON "directory_integration"("tenant_id");

-- CreateIndex
CREATE INDEX "directory_integration_directory_name_idx" ON "directory_integration"("directory_name");

-- CreateIndex
CREATE INDEX "directory_integration_directory_type_idx" ON "directory_integration"("directory_type");

-- CreateIndex
CREATE INDEX "directory_integration_status_idx" ON "directory_integration"("status");

-- CreateIndex
CREATE INDEX "directory_integration_tenant_id_status_idx" ON "directory_integration"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "directory_integration_directory_type_status_idx" ON "directory_integration"("directory_type", "status");

-- CreateIndex
CREATE INDEX "directory_integration_created_by_created_at_idx" ON "directory_integration"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "directory_integration_modified_by_modified_at_idx" ON "directory_integration"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "client_users_forgot_password_token_key" ON "client_users"("forgot_password_token");

-- CreateIndex
CREATE INDEX "client_users_tenant_id_idx" ON "client_users"("tenant_id");

-- CreateIndex
CREATE INDEX "client_users_full_name_idx" ON "client_users"("full_name");

-- CreateIndex
CREATE INDEX "client_users_email_idx" ON "client_users"("email");

-- CreateIndex
CREATE INDEX "client_users_status_idx" ON "client_users"("status");

-- CreateIndex
CREATE INDEX "client_users_deleted_at_idx" ON "client_users"("deleted_at");

-- CreateIndex
CREATE INDEX "client_users_tenant_id_status_idx" ON "client_users"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "client_users_email_status_idx" ON "client_users"("email", "status");

-- CreateIndex
CREATE INDEX "client_users_created_by_created_at_idx" ON "client_users"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "client_users_modified_by_modified_at_idx" ON "client_users"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "client_mfa_configs_user_id_idx" ON "client_mfa_configs"("user_id");

-- CreateIndex
CREATE INDEX "client_mfa_configs_tenant_id_idx" ON "client_mfa_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "client_mfa_configs_policy_name_idx" ON "client_mfa_configs"("policy_name");

-- CreateIndex
CREATE INDEX "client_mfa_configs_method_type_idx" ON "client_mfa_configs"("method_type");

-- CreateIndex
CREATE INDEX "client_mfa_configs_status_idx" ON "client_mfa_configs"("status");

-- CreateIndex
CREATE INDEX "client_mfa_configs_user_id_tenant_id_status_idx" ON "client_mfa_configs"("user_id", "tenant_id", "status");

-- CreateIndex
CREATE INDEX "client_mfa_configs_tenant_id_method_type_idx" ON "client_mfa_configs"("tenant_id", "method_type");

-- CreateIndex
CREATE INDEX "client_mfa_configs_created_by_created_at_idx" ON "client_mfa_configs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "client_mfa_configs_modified_by_modified_at_idx" ON "client_mfa_configs"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_audit_log_id_idx" ON "client_audit_logs"("audit_log_id");

-- CreateIndex
CREATE INDEX "client_audit_logs_client_user_id_idx" ON "client_audit_logs"("client_user_id");

-- CreateIndex
CREATE INDEX "client_audit_logs_ip_address_idx" ON "client_audit_logs"("ip_address");

-- CreateIndex
CREATE INDEX "client_audit_logs_status_idx" ON "client_audit_logs"("status");

-- CreateIndex
CREATE INDEX "client_audit_logs_group_id_idx" ON "client_audit_logs"("group_id");

-- CreateIndex
CREATE INDEX "client_audit_logs_department_id_idx" ON "client_audit_logs"("department_id");

-- CreateIndex
CREATE INDEX "client_audit_logs_client_user_id_created_at_idx" ON "client_audit_logs"("client_user_id", "created_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_group_id_created_at_idx" ON "client_audit_logs"("group_id", "created_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_department_id_created_at_idx" ON "client_audit_logs"("department_id", "created_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_module_status_created_at_idx" ON "client_audit_logs"("module", "status", "created_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_created_by_created_at_idx" ON "client_audit_logs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "client_audit_logs_ip_address_status_idx" ON "client_audit_logs"("ip_address", "status");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_history" ADD CONSTRAINT "password_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_history" ADD CONSTRAINT "password_history_tenant_password_config_id_fkey" FOREIGN KEY ("tenant_password_config_id") REFERENCES "tenant_password_configs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_history" ADD CONSTRAINT "password_history_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_history" ADD CONSTRAINT "password_history_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_group_mapping" ADD CONSTRAINT "user_group_mapping_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_group_mapping" ADD CONSTRAINT "user_group_mapping_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_group_mapping" ADD CONSTRAINT "user_group_mapping_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_group_mapping" ADD CONSTRAINT "user_group_mapping_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_mfa_configs" ADD CONSTRAINT "user_mfa_configs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_mfa_configs" ADD CONSTRAINT "user_mfa_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_mfa_configs" ADD CONSTRAINT "user_mfa_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_mfa_configs" ADD CONSTRAINT "user_mfa_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_types" ADD CONSTRAINT "role_types_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_types" ADD CONSTRAINT "role_types_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_role_type_id_fkey" FOREIGN KEY ("role_type_id") REFERENCES "role_types"("role_type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_names" ADD CONSTRAINT "module_names_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_names" ADD CONSTRAINT "module_names_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_types" ADD CONSTRAINT "group_types_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_types" ADD CONSTRAINT "group_types_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "groups" ADD CONSTRAINT "groups_group_type_id_fkey" FOREIGN KEY ("group_type_id") REFERENCES "group_types"("group_type_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "groups" ADD CONSTRAINT "groups_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "groups" ADD CONSTRAINT "groups_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "departments" ADD CONSTRAINT "departments_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "applications" ADD CONSTRAINT "applications_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_whitelist_ip" ADD CONSTRAINT "application_whitelist_ip_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_whitelist_ip" ADD CONSTRAINT "application_whitelist_ip_application_id_fkey" FOREIGN KEY ("application_id") REFERENCES "applications"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_whitelist_ip" ADD CONSTRAINT "application_whitelist_ip_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_whitelist_ip" ADD CONSTRAINT "application_whitelist_ip_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_application_mapping" ADD CONSTRAINT "group_application_mapping_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_application_mapping" ADD CONSTRAINT "group_application_mapping_app_id_fkey" FOREIGN KEY ("app_id") REFERENCES "applications"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_application_mapping" ADD CONSTRAINT "group_application_mapping_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_application_mapping" ADD CONSTRAINT "group_application_mapping_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "help_and_support" ADD CONSTRAINT "help_and_support_requester_user_id_fkey" FOREIGN KEY ("requester_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_templates" ADD CONSTRAINT "email_templates_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_templates" ADD CONSTRAINT "email_templates_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_templates" ADD CONSTRAINT "email_templates_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_scheduler" ADD CONSTRAINT "report_scheduler_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_scheduler" ADD CONSTRAINT "report_scheduler_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_scheduler" ADD CONSTRAINT "report_scheduler_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_scheduler" ADD CONSTRAINT "report_scheduler_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domains" ADD CONSTRAINT "domains_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_domain_id_fkey" FOREIGN KEY ("domain_id") REFERENCES "domains"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_app_id_fkey" FOREIGN KEY ("app_id") REFERENCES "applications"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_assigned_by_fkey" FOREIGN KEY ("assigned_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "domain_grp_dpt_app_mapping" ADD CONSTRAINT "domain_grp_dpt_app_mapping_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "policies" ADD CONSTRAINT "policies_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "policies" ADD CONSTRAINT "policies_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "policies" ADD CONSTRAINT "policies_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "policies" ADD CONSTRAINT "policies_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_lockout_history" ADD CONSTRAINT "account_lockout_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_lockout_history" ADD CONSTRAINT "account_lockout_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_lockout_history" ADD CONSTRAINT "account_lockout_history_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "account_lockout_history" ADD CONSTRAINT "account_lockout_history_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "security_alerts" ADD CONSTRAINT "security_alerts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "security_alerts" ADD CONSTRAINT "security_alerts_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "security_alerts" ADD CONSTRAINT "security_alerts_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "security_alerts" ADD CONSTRAINT "security_alerts_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "directory_integration" ADD CONSTRAINT "directory_integration_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "directory_integration" ADD CONSTRAINT "directory_integration_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "directory_integration" ADD CONSTRAINT "directory_integration_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "directory_integration" ADD CONSTRAINT "directory_integration_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_users" ADD CONSTRAINT "client_users_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_users" ADD CONSTRAINT "client_users_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_users" ADD CONSTRAINT "client_users_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_mfa_configs" ADD CONSTRAINT "client_mfa_configs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "client_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_mfa_configs" ADD CONSTRAINT "client_mfa_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_mfa_configs" ADD CONSTRAINT "client_mfa_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_mfa_configs" ADD CONSTRAINT "client_mfa_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_audit_logs" ADD CONSTRAINT "client_audit_logs_client_user_id_fkey" FOREIGN KEY ("client_user_id") REFERENCES "client_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_audit_logs" ADD CONSTRAINT "client_audit_logs_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("group_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_audit_logs" ADD CONSTRAINT "client_audit_logs_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "client_audit_logs" ADD CONSTRAINT "client_audit_logs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
