export function getHost(): string {
  return window.location.host;
}

export function getSubdomain(): string | null {
  const host = getHost();
  const hostNoPort = host.split(':')[0] || '';
  const parts = hostNoPort.split('.').filter(Boolean);

  // acme.localhost => acme
  if (parts.length > 1 && parts[0] !== 'localhost' && parts[0] !== 'www') return parts[0];

  return null;
}

function getBaseDomain(): string {
  return (import.meta as any).env?.VITE_BASE_DOMAIN || 'localhost';
}

function getProtocol(): string {
  return window.location.protocol;
}

function getSuperAdminApiUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_SUPERADMIN_API_URL;
  if (envUrl) return envUrl;

  const port = (import.meta as any).env?.VITE_SUPERADMIN_API_PORT || '3001';
  return `${getProtocol()}//${getBaseDomain()}:${port}`;
}

function getTenantApiPort(): string {
  return (import.meta as any).env?.VITE_TENANT_API_PORT || '3002';
}

export function getSuperAdminApiBaseUrl(): string {
  return getSuperAdminApiUrl();
}

export function getTenantApiBaseUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_TENANT_API_URL;
  if (envUrl) return envUrl;

  const sub = getSubdomain();
  const port = getTenantApiPort();

  if (!sub) return `${getProtocol()}//${getBaseDomain()}:${port}`;
  return `${getProtocol()}//${sub}.${getBaseDomain()}:${port}`;
}

export function getTenantFrontendUrlForSubdomain(subdomain: string): string {
  const envUrl = (import.meta as any).env?.VITE_TENANT_FRONTEND_URL;
  if (envUrl) return envUrl.replace('{subdomain}', subdomain);

  const port = (import.meta as any).env?.VITE_TENANT_FRONTEND_PORT || '5174';
  return `${getProtocol()}//${subdomain}.${getBaseDomain()}:${port}`;
}

export function getSuperAdminFrontendUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_SUPERADMIN_FRONTEND_URL;
  if (envUrl) return envUrl;

  const port = (import.meta as any).env?.VITE_SUPERADMIN_FRONTEND_PORT || '5173';
  return `${getProtocol()}//${getBaseDomain()}:${port}`;
}
