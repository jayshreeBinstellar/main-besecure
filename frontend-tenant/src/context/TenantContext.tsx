import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSubdomain, getSuperAdminFrontendUrl } from '../services/api/urls';
import { superAdminApi } from '../services/api';

interface TenantContextType {
  tenant: any;
  loading: boolean;
  error: string | null;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenant, setTenant] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTenantData = async () => {
      try {
        const subdomain = getSubdomain();
        if (!subdomain) {
          setLoading(false);
          return;
        }
        const response = await superAdminApi.getTenantStatus(subdomain);
        if (!response.data || response.data.status !== 'ACTIVE') {
          console.warn(`Unauthorized or inactive subdomain: ${subdomain}. Redirecting to SuperAdmin.`);
          window.location.href = `${getSuperAdminFrontendUrl()}/login`;
          return;
        }
        setTenant(response.data);
      } catch (err: any) {
        console.error('Failed to fetch tenant metadata:', err);
        if (err.response?.status === 404) {
          window.location.href = `${getSuperAdminFrontendUrl()}/login`;
          return;
        }
        setError('Failed to load store configuration');
      } finally {
        setLoading(false);
      }
    };

    fetchTenantData();
  }, []);

  return (
    <TenantContext.Provider value={{ tenant, loading, error }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};
