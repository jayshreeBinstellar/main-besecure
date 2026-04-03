export function getHost(): string {
  return window.location.host;
}

export function getPrincipalDomain(): string {
  return (import.meta as any).env?.VITE_BASE_DOMAIN || 'localhost';
}

export function getSuperAdminFrontendUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_SUPERADMIN_FRONTEND_URL;
  if (envUrl) return envUrl;

  const base = getPrincipalDomain();
  const port = (import.meta as any).env?.VITE_SUPERADMIN_FRONTEND_PORT || '5173';
  const protocol = window.location.protocol;
  
  return `${protocol}//${base}${port && port !== '80' && port !== '443' ? `:${port}` : ''}`;
}

export function isSubdomainPresent(): boolean {
  const host = window.location.hostname;
  const base = getPrincipalDomain();

  if (host === base) return false;
  
  // Handle localhost case (xyz.localhost)
  if (base === 'localhost') {
    return host !== 'localhost' && host.endsWith('.localhost');
  }

  // Handle production case (xyz.example.com)
  return host.endsWith(`.${base}`);
}

export function getAuthorizedBaseUrl(): string {
  return getSuperAdminFrontendUrl();
}
