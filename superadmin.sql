-- CreateEnum
CREATE TYPE "SessionType" AS ENUM ('WEB', 'MOBILE', 'API');

-- CreateEnum
CREATE TYPE "SessionStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "TenantStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('FIXED', 'CUSTOM');

-- CreateEnum
CREATE TYPE "BillingFrequency" AS ENUM ('MONTHLY', 'YEARLY');

-- CreateEnum
CREATE TYPE "Currency" AS ENUM ('USD', 'AUD', 'INR');

-- CreateEnum
CREATE TYPE "PlanStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "ModuleStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "PermissionType" AS ENUM ('USER');

-- CreateEnum
CREATE TYPE "PermissionLevel" AS ENUM ('READ', 'WRITE', 'EDIT', 'DELETE', 'FULL');

-- CreateEnum
CREATE TYPE "PermissionStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "PaymentGateway" AS ENUM ('STRIPE', 'RAZORPAY');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('CARD', 'BANK', 'WALLET');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'PROCESSING', 'SUCCESSFUL', 'FAILED', 'DISMISSED');

-- CreateEnum
CREATE TYPE "IssueCategory" AS ENUM ('LOGIN_ISSUE', 'SECURITY_ALERT');

-- CreateEnum
CREATE TYPE "ApprovalStatus" AS ENUM ('APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "EventType" AS ENUM ('INSERT', 'UPDATE', 'DELETE', 'SCHEMA_CHANGE');

-- CreateEnum
CREATE TYPE "ChangeLevel" AS ENUM ('ROW', 'TABLE', 'DATABASE');

-- CreateEnum
CREATE TYPE "ExecutedByType" AS ENUM ('USER', 'SERVICE', 'SYSTEM');

-- CreateEnum
CREATE TYPE "ExecutionStatus" AS ENUM ('SUCCESS', 'FAILED');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('INFO', 'WARNING', 'ERROR', 'ALERT');

-- CreateEnum
CREATE TYPE "InvoiceType" AS ENUM ('AUTO', 'MANUAL');

-- CreateEnum
CREATE TYPE "InvoiceStatus" AS ENUM ('PAID', 'AWAITING', 'DISMISSED', 'OVERDUE');

-- CreateEnum
CREATE TYPE "CurrentPlan" AS ENUM ('PERSONAL', 'BUSINESS', 'ENTERPRISE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "SubscriptionStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'TRIAL');

-- CreateEnum
CREATE TYPE "SchedulerStatus" AS ENUM ('ACTIVE', 'DISABLED');

-- CreateEnum
CREATE TYPE "StatusChangeSource" AS ENUM ('SYSTEM', 'ADMIN');

-- CreateEnum
CREATE TYPE "SubscriptionNotificationDuration" AS ENUM ('7 Days', '15 Days', '30 Days');

-- CreateEnum
CREATE TYPE "EncryptionType" AS ENUM ('STARTTLS', 'SSL');

-- CreateEnum
CREATE TYPE "RoleStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "AuditResult" AS ENUM ('SUCCESS', 'FAILED');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "first_name" VARCHAR(255) NOT NULL,
    "last_name" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(255) NOT NULL,
    "role_id" UUID NOT NULL,
    "role_permission_id" UUID NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "city" VARCHAR(255) NOT NULL,
    "country" VARCHAR(255) NOT NULL,
    "timezone" VARCHAR(64) DEFAULT 'UTC',
    "phone_number" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255),
    "is_2fa_enabled" BOOLEAN,
    "is_active" BOOLEAN,
    "last_login" TIMESTAMP(3),
    "reset_password_token" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "token_hash" VARCHAR(255),
    "session_type" "SessionType",
    "ip_address" VARCHAR(255) NOT NULL,
    "browser_info" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "is_active" "SessionStatus",
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenants" (
    "id" UUID NOT NULL,
    "tenant_name" VARCHAR(255) NOT NULL,
    "first_name" VARCHAR(255) NOT NULL,
    "last_name" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(255) NOT NULL,
    "dob" DATE,
    "tenant_code" VARCHAR(255),
    "billing_address" VARCHAR(255) NOT NULL,
    "phone_number" VARCHAR(255) NOT NULL,
    "plan_id" UUID,
    "plan_name" VARCHAR(255),
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "timezone" VARCHAR(255) DEFAULT 'UTC',
    "locale" VARCHAR(255) DEFAULT 'en',
    "origin_country" VARCHAR(255) NOT NULL,
    "allowed_countries" JSONB NOT NULL,
    "is_active" "TenantStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "tenants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "additional_contact_details" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "contact_label" VARCHAR(255),
    "full_name" VARCHAR(255),
    "email" VARCHAR(255),
    "phone_number" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "additional_contact_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_password_configs" (
    "id" UUID NOT NULL,
    "tenant_id" UUID,
    "password_min_length" INTEGER NOT NULL DEFAULT 8,
    "password_expiry_days" INTEGER NOT NULL DEFAULT 90,
    "require_special_character" BOOLEAN,
    "password_history_count" INTEGER NOT NULL,
    "require_uppercase_letter" BOOLEAN,
    "require_lowercase_letter" BOOLEAN,
    "max_failed_attempts" INTEGER NOT NULL,
    "require_number" BOOLEAN,
    "allowed_special_characters" VARCHAR(255),
    "lockout_duration" INTEGER NOT NULL DEFAULT 30,
    "block_common_password" BOOLEAN,
    "disallow_username" BOOLEAN,
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_password_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_general_configs" (
    "id" UUID NOT NULL,
    "tenant_id" UUID,
    "2fa_disable" BOOLEAN,
    "subscription_notification_duration" "SubscriptionNotificationDuration",
    "subscription_email_notification" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_general_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_allowed_ips" (
    "id" UUID NOT NULL,
    "tenant_id" UUID,
    "allowed_ip" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_allowed_ips_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_smtp_details" (
    "id" UUID NOT NULL,
    "tenant_id" UUID,
    "host" VARCHAR(255) NOT NULL,
    "port" INTEGER NOT NULL,
    "provider" VARCHAR(255),
    "password" VARCHAR(255) NOT NULL,
    "encryption_type" "EncryptionType",
    "username" VARCHAR(255) NOT NULL,
    "from_email_address" VARCHAR(255) NOT NULL,
    "from_display_name" VARCHAR(255) NOT NULL,
    "email_rate_limit" INTEGER NOT NULL,
    "allowed_email_domain" VARCHAR(255) NOT NULL,
    "notes" VARCHAR(255),
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_smtp_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "role_id" UUID NOT NULL,
    "role_name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "status" "RoleStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("role_id")
);

-- CreateTable
CREATE TABLE "role_permissions" (
    "id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "role_name" VARCHAR(255) NOT NULL,
    "module_name" VARCHAR(255),
    "permission_type" "PermissionType",
    "permission_level" "PermissionLevel",
    "status" "PermissionStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "module_names" (
    "id" UUID NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "status" "ModuleStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "module_names_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plans" (
    "plan_id" UUID NOT NULL,
    "plan_name" VARCHAR(255) NOT NULL,
    "plan_type" "PlanType",
    "user_limit" INTEGER NOT NULL,
    "features" JSONB NOT NULL,
    "billing_frequency" "BillingFrequency",
    "allowed_countries" JSONB NOT NULL,
    "currency" "Currency",
    "price" DECIMAL(10,2) NOT NULL,
    "status" "PlanStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "plans_pkey" PRIMARY KEY ("plan_id")
);

-- CreateTable
CREATE TABLE "tenant_plan_modules" (
    "id" UUID NOT NULL,
    "plan_id" UUID,
    "name" VARCHAR(255) NOT NULL,
    "features" JSONB NOT NULL,
    "status" "ModuleStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_plan_modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "widgets" (
    "id" UUID NOT NULL,
    "widget_name" VARCHAR(255) NOT NULL,
    "widget_code" VARCHAR(255) NOT NULL,
    "module_name" VARCHAR(255) NOT NULL,
    "api_endpoint" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255),
    "status" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "widgets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_subscriptions_history" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "plan_id" UUID NOT NULL,
    "subscribed_on" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "billing_frequency" "BillingFrequency",
    "amount" DECIMAL(10,2) NOT NULL,
    "next_payment_date" TIMESTAMP(3) NOT NULL,
    "cancelled_at" TIMESTAMP(3),
    "is_latest" BOOLEAN,
    "status" "SubscriptionStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,

    CONSTRAINT "tenant_subscriptions_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tenant_invoices_history" (
    "invoice_number" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "tenant_name" VARCHAR(255) NOT NULL,
    "invoice_code" VARCHAR(255) NOT NULL,
    "invoice_type" "InvoiceType",
    "subscription_history_id" UUID,
    "current_plan" "CurrentPlan",
    "billing_frequency" "BillingFrequency",
    "amount" DECIMAL(10,2) NOT NULL,
    "generated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_payment_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "invoice_paid_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3) NOT NULL,
    "total_amount" DECIMAL(10,2) NOT NULL,
    "taxable_amount" DECIMAL(10,2) NOT NULL,
    "gst_amount" DECIMAL(10,2) NOT NULL,
    "net_amount" DECIMAL(10,2) NOT NULL,
    "discount_amount" DECIMAL(10,2),
    "status" "InvoiceStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "tenant_invoices_history_pkey" PRIMARY KEY ("invoice_number")
);

-- CreateTable
CREATE TABLE "payments" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "invoice_number" UUID NOT NULL,
    "subscription_id" UUID NOT NULL,
    "payment_gateway" "PaymentGateway",
    "amount" DECIMAL(10,2) NOT NULL,
    "payment_method_type" "PaymentMethod",
    "metadata" JSONB,
    "processed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "PaymentStatus",
    "created_by" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "support_access_request" (
    "support_access_request_id" UUID NOT NULL,
    "tenant_id" UUID,
    "tenant_name" VARCHAR(255),
    "email" VARCHAR(255) NOT NULL,
    "access_token" VARCHAR(255) NOT NULL,
    "issue_category" "IssueCategory" NOT NULL,
    "request_summary" VARCHAR(255) NOT NULL,
    "request_duration" TIMESTAMP(3) NOT NULL,
    "approval_status" "ApprovalStatus",
    "approved_by" VARCHAR(255) NOT NULL,
    "approval_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rejection_reason" VARCHAR(255),
    "status" "RequestStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "support_access_request_pkey" PRIMARY KEY ("support_access_request_id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "audit_log_id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "actor_name" VARCHAR(255) NOT NULL,
    "role" VARCHAR(255) NOT NULL,
    "module" VARCHAR(255) NOT NULL,
    "target_object" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "ip_address" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "browser" VARCHAR(255),
    "device_type" VARCHAR(255),
    "os" VARCHAR(255),
    "is_active" "AuditResult" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("audit_log_id")
);

-- CreateTable
CREATE TABLE "db_change_logs" (
    "change_log_id" UUID NOT NULL,
    "tenant_id" UUID,
    "event_type" "EventType" NOT NULL,
    "change_level" "ChangeLevel" NOT NULL,
    "affected_table" VARCHAR(255) NOT NULL,
    "record_identifier" VARCHAR(255),
    "previous_data" JSONB,
    "current_data" JSONB,
    "changed_columns" JSONB,
    "executed_by_id" UUID,
    "executed_by_type" "ExecutedByType" NOT NULL,
    "request_source" VARCHAR(255),
    "transaction_id" VARCHAR(255),
    "execution_status" "ExecutionStatus" NOT NULL,
    "failure_details" VARCHAR(255),
    "execution_time_ms" INTEGER,
    "created_timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "db_change_logs_pkey" PRIMARY KEY ("change_log_id")
);

-- CreateTable
CREATE TABLE "email_templates" (
    "template_id" UUID NOT NULL,
    "subject" VARCHAR(255) NOT NULL,
    "email_to" VARCHAR(255) NOT NULL,
    "email_cc" VARCHAR(255),
    "email_bcc" VARCHAR(255),
    "description" VARCHAR(255) NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID NOT NULL,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "email_templates_pkey" PRIMARY KEY ("template_id")
);

-- CreateTable
CREATE TABLE "invoice_scheduler_history" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "invoice_history_id" UUID NOT NULL,
    "plan_id" UUID NOT NULL,
    "schedule_name" VARCHAR(255) NOT NULL,
    "frequency" "BillingFrequency",
    "start_date" TIMESTAMP(3) NOT NULL,
    "end_date" TIMESTAMP(3),
    "last_run" TIMESTAMP(3),
    "next_run" TIMESTAMP(3) NOT NULL,
    "email_template_id" UUID,
    "status" "SchedulerStatus",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3),
    "modified_by" UUID,

    CONSTRAINT "invoice_scheduler_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoice_status_logs" (
    "id" UUID NOT NULL,
    "invoice_history_id" UUID,
    "old_status" "InvoiceStatus",
    "new_status" "InvoiceStatus" NOT NULL,
    "change_source" "StatusChangeSource",
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" UUID,
    "modified_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,

    CONSTRAINT "invoice_status_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "notification_id" UUID NOT NULL,
    "notification_type" "NotificationType",
    "tenant_id" UUID,
    "tenant_name" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "is_archive" BOOLEAN NOT NULL DEFAULT true,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("notification_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_full_name_email_idx" ON "users"("full_name", "email");

-- CreateIndex
CREATE INDEX "users_role_id_is_active_idx" ON "users"("role_id", "is_active");

-- CreateIndex
CREATE INDEX "users_role_permission_id_idx" ON "users"("role_permission_id");

-- CreateIndex
CREATE INDEX "users_is_active_last_login_idx" ON "users"("is_active", "last_login");

-- CreateIndex
CREATE INDEX "users_created_by_created_at_idx" ON "users"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "users_modified_by_modified_at_idx" ON "users"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_token_hash_key" ON "sessions"("token_hash");

-- CreateIndex
CREATE INDEX "sessions_user_id_is_active_expires_at_idx" ON "sessions"("user_id", "is_active", "expires_at");

-- CreateIndex
CREATE INDEX "sessions_token_hash_idx" ON "sessions"("token_hash");

-- CreateIndex
CREATE INDEX "sessions_ip_address_session_type_idx" ON "sessions"("ip_address", "session_type");

-- CreateIndex
CREATE INDEX "sessions_created_by_created_at_idx" ON "sessions"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenants_tenant_code_key" ON "tenants"("tenant_code");

-- CreateIndex
CREATE INDEX "tenants_tenant_name_is_active_idx" ON "tenants"("tenant_name", "is_active");

-- CreateIndex
CREATE INDEX "tenants_full_name_email_idx" ON "tenants"("full_name", "email");

-- CreateIndex
CREATE INDEX "tenants_tenant_code_idx" ON "tenants"("tenant_code");

-- CreateIndex
CREATE INDEX "tenants_plan_id_is_active_idx" ON "tenants"("plan_id", "is_active");

-- CreateIndex
CREATE INDEX "tenants_allowed_countries_idx" ON "tenants"("allowed_countries");

-- CreateIndex
CREATE INDEX "tenants_created_by_created_at_idx" ON "tenants"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenants_modified_by_modified_at_idx" ON "tenants"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "tenants_deleted_at_idx" ON "tenants"("deleted_at");

-- CreateIndex
CREATE INDEX "additional_contact_details_tenant_id_email_idx" ON "additional_contact_details"("tenant_id", "email");

-- CreateIndex
CREATE INDEX "additional_contact_details_created_by_created_at_idx" ON "additional_contact_details"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_password_configs_tenant_id_key" ON "tenant_password_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_password_configs_tenant_id_status_idx" ON "tenant_password_configs"("tenant_id", "status");

-- CreateIndex
CREATE INDEX "tenant_password_configs_password_history_count_max_failed_a_idx" ON "tenant_password_configs"("password_history_count", "max_failed_attempts");

-- CreateIndex
CREATE INDEX "tenant_password_configs_lockout_duration_idx" ON "tenant_password_configs"("lockout_duration");

-- CreateIndex
CREATE INDEX "tenant_password_configs_created_by_created_at_idx" ON "tenant_password_configs"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_general_configs_tenant_id_key" ON "tenant_general_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_general_configs_tenant_id_idx" ON "tenant_general_configs"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_general_configs_created_by_created_at_idx" ON "tenant_general_configs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenant_allowed_ips_tenant_id_allowed_ip_status_idx" ON "tenant_allowed_ips"("tenant_id", "allowed_ip", "status");

-- CreateIndex
CREATE INDEX "tenant_allowed_ips_created_by_created_at_idx" ON "tenant_allowed_ips"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_smtp_details_tenant_id_key" ON "tenant_smtp_details"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_smtp_details_tenant_id_host_status_idx" ON "tenant_smtp_details"("tenant_id", "host", "status");

-- CreateIndex
CREATE INDEX "tenant_smtp_details_email_rate_limit_idx" ON "tenant_smtp_details"("email_rate_limit");

-- CreateIndex
CREATE INDEX "tenant_smtp_details_created_by_created_at_idx" ON "tenant_smtp_details"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "roles_role_name_key" ON "roles"("role_name");

-- CreateIndex
CREATE INDEX "roles_role_name_status_idx" ON "roles"("role_name", "status");

-- CreateIndex
CREATE INDEX "roles_created_by_created_at_idx" ON "roles"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "role_permissions_role_id_module_name_permission_level_idx" ON "role_permissions"("role_id", "module_name", "permission_level");

-- CreateIndex
CREATE INDEX "role_permissions_role_name_status_idx" ON "role_permissions"("role_name", "status");

-- CreateIndex
CREATE INDEX "role_permissions_created_by_created_at_idx" ON "role_permissions"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "module_names_name_key" ON "module_names"("name");

-- CreateIndex
CREATE INDEX "module_names_name_status_idx" ON "module_names"("name", "status");

-- CreateIndex
CREATE INDEX "module_names_created_by_created_at_idx" ON "module_names"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "plans_plan_name_key" ON "plans"("plan_name");

-- CreateIndex
CREATE INDEX "plans_plan_name_status_idx" ON "plans"("plan_name", "status");

-- CreateIndex
CREATE INDEX "plans_user_limit_billing_frequency_idx" ON "plans"("user_limit", "billing_frequency");

-- CreateIndex
CREATE INDEX "plans_allowed_countries_idx" ON "plans"("allowed_countries");

-- CreateIndex
CREATE INDEX "plans_created_by_created_at_idx" ON "plans"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_plan_modules_name_key" ON "tenant_plan_modules"("name");

-- CreateIndex
CREATE INDEX "tenant_plan_modules_plan_id_name_status_idx" ON "tenant_plan_modules"("plan_id", "name", "status");

-- CreateIndex
CREATE INDEX "tenant_plan_modules_created_by_created_at_idx" ON "tenant_plan_modules"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "widgets_widget_code_key" ON "widgets"("widget_code");

-- CreateIndex
CREATE INDEX "widgets_widget_code_idx" ON "widgets"("widget_code");

-- CreateIndex
CREATE INDEX "widgets_widget_name_module_name_status_idx" ON "widgets"("widget_name", "module_name", "status");

-- CreateIndex
CREATE INDEX "widgets_created_by_created_at_idx" ON "widgets"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenant_subscriptions_history_tenant_id_status_next_payment__idx" ON "tenant_subscriptions_history"("tenant_id", "status", "next_payment_date");

-- CreateIndex
CREATE INDEX "tenant_subscriptions_history_plan_id_billing_frequency_idx" ON "tenant_subscriptions_history"("plan_id", "billing_frequency");

-- CreateIndex
CREATE INDEX "tenant_subscriptions_history_created_by_created_at_idx" ON "tenant_subscriptions_history"("created_by", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "tenant_invoices_history_tenant_id_key" ON "tenant_invoices_history"("tenant_id");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_tenant_id_status_generated_date_idx" ON "tenant_invoices_history"("tenant_id", "status", "generated_date");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_tenant_name_invoice_code_idx" ON "tenant_invoices_history"("tenant_name", "invoice_code");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_subscription_history_id_idx" ON "tenant_invoices_history"("subscription_history_id");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_total_amount_taxable_amount_gst_amo_idx" ON "tenant_invoices_history"("total_amount", "taxable_amount", "gst_amount");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_created_by_created_at_idx" ON "tenant_invoices_history"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "tenant_invoices_history_modified_by_modified_at_idx" ON "tenant_invoices_history"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "payments_tenant_id_status_processed_at_idx" ON "payments"("tenant_id", "status", "processed_at");

-- CreateIndex
CREATE INDEX "payments_invoice_number_subscription_id_idx" ON "payments"("invoice_number", "subscription_id");

-- CreateIndex
CREATE INDEX "payments_payment_gateway_payment_method_type_idx" ON "payments"("payment_gateway", "payment_method_type");

-- CreateIndex
CREATE INDEX "payments_created_by_created_at_idx" ON "payments"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "payments_modified_by_modified_at_idx" ON "payments"("modified_by", "modified_at");

-- CreateIndex
CREATE UNIQUE INDEX "support_access_request_access_token_key" ON "support_access_request"("access_token");

-- CreateIndex
CREATE INDEX "support_access_request_tenant_id_approval_status_status_idx" ON "support_access_request"("tenant_id", "approval_status", "status");

-- CreateIndex
CREATE INDEX "support_access_request_tenant_name_email_idx" ON "support_access_request"("tenant_name", "email");

-- CreateIndex
CREATE INDEX "support_access_request_access_token_idx" ON "support_access_request"("access_token");

-- CreateIndex
CREATE INDEX "support_access_request_issue_category_request_duration_idx" ON "support_access_request"("issue_category", "request_duration");

-- CreateIndex
CREATE INDEX "support_access_request_created_by_created_at_idx" ON "support_access_request"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_tenant_id_module_created_at_idx" ON "audit_logs"("tenant_id", "module", "created_at");

-- CreateIndex
CREATE INDEX "audit_logs_ip_address_location_is_active_idx" ON "audit_logs"("ip_address", "location", "is_active");

-- CreateIndex
CREATE INDEX "audit_logs_created_by_created_at_idx" ON "audit_logs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "db_change_logs_tenant_id_event_type_affected_table_idx" ON "db_change_logs"("tenant_id", "event_type", "affected_table");

-- CreateIndex
CREATE INDEX "db_change_logs_change_level_execution_status_created_timest_idx" ON "db_change_logs"("change_level", "execution_status", "created_timestamp");

-- CreateIndex
CREATE INDEX "db_change_logs_executed_by_id_executed_by_type_idx" ON "db_change_logs"("executed_by_id", "executed_by_type");

-- CreateIndex
CREATE INDEX "db_change_logs_transaction_id_idx" ON "db_change_logs"("transaction_id");

-- CreateIndex
CREATE INDEX "email_templates_status_subject_idx" ON "email_templates"("status", "subject");

-- CreateIndex
CREATE INDEX "email_templates_created_by_created_at_idx" ON "email_templates"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "email_templates_modified_by_modified_at_idx" ON "email_templates"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_tenant_id_status_next_run_idx" ON "invoice_scheduler_history"("tenant_id", "status", "next_run");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_invoice_history_id_frequency_idx" ON "invoice_scheduler_history"("invoice_history_id", "frequency");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_plan_id_start_date_idx" ON "invoice_scheduler_history"("plan_id", "start_date");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_email_template_id_idx" ON "invoice_scheduler_history"("email_template_id");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_created_by_created_at_idx" ON "invoice_scheduler_history"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "invoice_scheduler_history_modified_by_modified_at_idx" ON "invoice_scheduler_history"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "invoice_status_logs_invoice_history_id_new_status_created_a_idx" ON "invoice_status_logs"("invoice_history_id", "new_status", "created_at");

-- CreateIndex
CREATE INDEX "invoice_status_logs_created_by_created_at_idx" ON "invoice_status_logs"("created_by", "created_at");

-- CreateIndex
CREATE INDEX "invoice_status_logs_modified_by_modified_at_idx" ON "invoice_status_logs"("modified_by", "modified_at");

-- CreateIndex
CREATE INDEX "notifications_tenant_id_is_read_date_idx" ON "notifications"("tenant_id", "is_read", "date");

-- CreateIndex
CREATE INDEX "notifications_tenant_name_notification_type_idx" ON "notifications"("tenant_name", "notification_type");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_permission_id_fkey" FOREIGN KEY ("role_permission_id") REFERENCES "role_permissions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenants" ADD CONSTRAINT "tenants_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "plans"("plan_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenants" ADD CONSTRAINT "tenants_plan_name_fkey" FOREIGN KEY ("plan_name") REFERENCES "plans"("plan_name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenants" ADD CONSTRAINT "tenants_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenants" ADD CONSTRAINT "tenants_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "additional_contact_details" ADD CONSTRAINT "additional_contact_details_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "additional_contact_details" ADD CONSTRAINT "additional_contact_details_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "additional_contact_details" ADD CONSTRAINT "additional_contact_details_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_password_configs" ADD CONSTRAINT "tenant_password_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_general_configs" ADD CONSTRAINT "tenant_general_configs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_allowed_ips" ADD CONSTRAINT "tenant_allowed_ips_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_allowed_ips" ADD CONSTRAINT "tenant_allowed_ips_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_allowed_ips" ADD CONSTRAINT "tenant_allowed_ips_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_smtp_details" ADD CONSTRAINT "tenant_smtp_details_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_smtp_details" ADD CONSTRAINT "tenant_smtp_details_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_smtp_details" ADD CONSTRAINT "tenant_smtp_details_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("role_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_name_fkey" FOREIGN KEY ("role_name") REFERENCES "roles"("role_name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_module_name_fkey" FOREIGN KEY ("module_name") REFERENCES "module_names"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_names" ADD CONSTRAINT "module_names_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_names" ADD CONSTRAINT "module_names_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plans" ADD CONSTRAINT "plans_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plans" ADD CONSTRAINT "plans_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_plan_modules" ADD CONSTRAINT "tenant_plan_modules_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "plans"("plan_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_plan_modules" ADD CONSTRAINT "tenant_plan_modules_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_plan_modules" ADD CONSTRAINT "tenant_plan_modules_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "widgets" ADD CONSTRAINT "widgets_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "widgets" ADD CONSTRAINT "widgets_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_subscriptions_history" ADD CONSTRAINT "tenant_subscriptions_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_subscriptions_history" ADD CONSTRAINT "tenant_subscriptions_history_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "plans"("plan_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_subscriptions_history" ADD CONSTRAINT "tenant_subscriptions_history_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_invoices_history" ADD CONSTRAINT "tenant_invoices_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_invoices_history" ADD CONSTRAINT "tenant_invoices_history_subscription_history_id_fkey" FOREIGN KEY ("subscription_history_id") REFERENCES "tenant_subscriptions_history"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_invoices_history" ADD CONSTRAINT "tenant_invoices_history_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tenant_invoices_history" ADD CONSTRAINT "tenant_invoices_history_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_invoice_number_fkey" FOREIGN KEY ("invoice_number") REFERENCES "tenant_invoices_history"("invoice_number") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_subscription_id_fkey" FOREIGN KEY ("subscription_id") REFERENCES "tenant_subscriptions_history"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "support_access_request" ADD CONSTRAINT "support_access_request_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "support_access_request" ADD CONSTRAINT "support_access_request_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "support_access_request" ADD CONSTRAINT "support_access_request_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "db_change_logs" ADD CONSTRAINT "db_change_logs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "db_change_logs" ADD CONSTRAINT "db_change_logs_executed_by_id_fkey" FOREIGN KEY ("executed_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_templates" ADD CONSTRAINT "email_templates_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_templates" ADD CONSTRAINT "email_templates_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_invoice_history_id_fkey" FOREIGN KEY ("invoice_history_id") REFERENCES "tenant_invoices_history"("invoice_number") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "plans"("plan_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_email_template_id_fkey" FOREIGN KEY ("email_template_id") REFERENCES "email_templates"("template_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_scheduler_history" ADD CONSTRAINT "invoice_scheduler_history_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_status_logs" ADD CONSTRAINT "invoice_status_logs_invoice_history_id_fkey" FOREIGN KEY ("invoice_history_id") REFERENCES "tenant_invoices_history"("invoice_number") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_status_logs" ADD CONSTRAINT "invoice_status_logs_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_status_logs" ADD CONSTRAINT "invoice_status_logs_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;
