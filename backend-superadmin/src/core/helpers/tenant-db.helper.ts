export function buildTenantDbName(tenantCode: string): string {
  return `tenant_${(tenantCode || '').replace(/[^a-zA-Z0-9]/g, '_')}`;
}

export function buildTenantDbUrlFromTemplate(dbName: string): string {
  const template = process.env.TENANT_DB_URL_TEMPLATE;
  if (!template) {
    throw new Error('TENANT_DB_URL_TEMPLATE is not set (example: postgresql://user:pass@host:5432/{dbName}?schema=public)');
  }

  return template.replace('{dbName}', dbName);
}
