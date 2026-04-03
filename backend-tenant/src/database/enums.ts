export enum UserType {
  ADMIN = 'ADMIN',
  CLIENT_USER = 'CLIENT_USER',
  END_USER = 'END_USER',
  MANAGER = 'MANAGER',
}

export enum SessionType {
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  API = 'API',
}

export enum SessionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum MfaMethodType {
  SMS = 'SMS',
  EMAIL_OTP = 'EMAIL_OTP',
  TOTP = 'TOTP',
  PUSH = 'PUSH',
  WEBAUTHN = 'WEBAUTHN',
}

export enum MfaEnforcementLevel {
  REQUIRED = 'REQUIRED',
  CONDITIONAL = 'CONDITIONAL',
  MANDATORY = 'MANDATORY',
}

export enum RoleStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum RoleTypeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum GroupStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum GroupTypeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum ApplicationStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum DepartmentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum PolicyStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum RolePermissionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum GroupAppMappingStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum ModuleNameStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum ApplicationType {
  SSO = 'SSO',
  VAULT = 'VAULT',
}

export enum Protocol {
  SAML = 'SAML',
  OIDC = 'OIDC',
  WS_FED = 'WS_FED',
  OAUTH = 'OAUTH',
}

export enum ProvisioningType {
  MANUAL = 'MANUAL',
  AUTOMATIC = 'AUTOMATIC',
  AUTO = 'AUTO',
}

export enum SamlNameIdFormat {
  EMAIL = 'EMAIL',
  UNSPECIFIED = 'UNSPECIFIED',
  X509_SUBJECT = 'X509_SUBJECT',
  WINDOWS_DOMAIN_QUALIFIED_NAME = 'WINDOWS_DOMAIN_QUALIFIED_NAME',
  KERBEROS = 'KERBEROS',
  ENTITY = 'ENTITY',
  PERSISTENT = 'PERSISTENT',
  TRANSIENT = 'TRANSIENT',
}

export enum TokenType {
  SAML2 = 'SAML2',
  JWT = 'JWT',
}

export enum GrantType {
  AUTHORIZATION_CODE = 'AUTHORIZATION_CODE',
  CLIENT_CREDENTIALS = 'CLIENT_CREDENTIALS',
  REFRESH_TOKEN = 'REFRESH_TOKEN',
  PASSWORD = 'PASSWORD',
  IMPLICIT = 'IMPLICIT',
}

export enum Frequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export enum AlertType {
  INFO = 'INFO',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
}

export enum AlertSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum DirectoryType {
  ACTIVE_DIRECTORY = 'ACTIVE_DIRECTORY',
  LDAP = 'LDAP',
  OKTA = 'OKTA',
}
