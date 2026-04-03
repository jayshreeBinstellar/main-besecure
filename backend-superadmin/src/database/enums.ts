export enum SessionType {
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  API = 'API',
}

export enum SessionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum TenantStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export enum PlanType {
  FIXED = 'FIXED',
  CUSTOM = 'CUSTOM',
}

export enum PlanBillingFrequency {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export enum SubscriptionBillingFrequency {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export enum InvoiceBillingFrequency {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export enum SchedulerBillingFrequency {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export enum Currency {
  USD = 'USD',
  AUD = 'AUD',
  INR = 'INR',
}

export enum PlanStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum ModuleNameStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum PlanModuleStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum PermissionType {
  USER = 'USER',
}

export enum PermissionLevel {
  READ = 'READ',
  WRITE = 'WRITE',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  FULL = 'FULL',
}

export enum PermissionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum PaymentGateway {
  STRIPE = 'STRIPE',
  RAZORPAY = 'RAZORPAY',
}

export enum PaymentMethod {
  CARD = 'CARD',
  BANK = 'BANK',
  WALLET = 'WALLET',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SUCCESSFUL = 'SUCCESSFUL',
  FAILED = 'FAILED',
  DISMISSED = 'DISMISSED',
}

export enum IssueCategory {
  LOGIN_ISSUE = 'LOGIN_ISSUE',
  SECURITY_ALERT = 'SECURITY_ALERT',
}

export enum ApprovalStatus {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum RequestStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum EventType {
  INSERT = 'INSERT',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  SCHEMA_CHANGE = 'SCHEMA_CHANGE',
}

export enum ChangeLevel {
  ROW = 'ROW',
  TABLE = 'TABLE',
  DATABASE = 'DATABASE',
}

export enum ExecutedByType {
  USER = 'USER',
  SERVICE = 'SERVICE',
  SYSTEM = 'SYSTEM',
}

export enum ExecutionStatus {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export enum NotificationType {
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  ALERT = 'ALERT',
}

export enum InvoiceType {
  AUTO = 'AUTO',
  MANUAL = 'MANUAL',
}

export enum InvoiceStatus {
  PAID = 'PAID',
  AWAITING = 'AWAITING',
  DISMISSED = 'DISMISSED',
  OVERDUE = 'OVERDUE',
}

export enum LogInvoiceStatus {
  PAID = 'PAID',
  AWAITING = 'AWAITING',
  DISMISSED = 'DISMISSED',
  OVERDUE = 'OVERDUE',
}

export enum CurrentPlan {
  PERSONAL = 'PERSONAL',
  BUSINESS = 'BUSINESS',
  ENTERPRISE = 'ENTERPRISE',
  CUSTOM = 'CUSTOM',
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  TRIAL = 'TRIAL',
}

export enum SchedulerStatus {
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED',
}

export enum StatusChangeSource {
  SYSTEM = 'SYSTEM',
  ADMIN = 'ADMIN',
}

export enum SubscriptionNotificationDuration {
  DAYS_7 = '7 Days',
  DAYS_15 = '15 Days',
  DAYS_30 = '30 Days',
}

export enum EncryptionType {
  STARTTLS = 'STARTTLS',
  SSL = 'SSL',
}

export enum RoleStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum AuditResult {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}
