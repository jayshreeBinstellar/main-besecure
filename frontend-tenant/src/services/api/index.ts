import { tenantApiClient, superAdminApiClient } from '../../interceptor/apiClient';

export const superAdminApi = {
  getTenantStatus(subdomain: string) {
    return superAdminApiClient.get(`/tenants/status/${subdomain}`);
  },
  registerTenant(payload: {
    name: string;
    subdomain: string;
    adminEmail?: string;
    adminName?: string;
    adminPassword?: string;
  }) {
    return superAdminApiClient.post('/tenants/register', payload);
  },
};

export const tenantApi = {
  getTenantConfig() {
    return tenantApiClient.get('/tenant/config');
  },
  login(payload: { email: string; password: string }) {
    return tenantApiClient.post('/auth/login', payload);
  },
  signup(payload: { name: string; email: string; password: string }) {
    return tenantApiClient.post('/auth/signup', payload);
  },
  forgotPassword(email: string) {
    return tenantApiClient.post('/auth/forgot-password', { email });
  },
  verifyOtp(payload: { email: string; otp: string }) {
    return tenantApiClient.post('/auth/verify-otp', payload);
  },
  resetPassword(payload: { email: string; resetToken: string; newPassword: string }) {
    return tenantApiClient.post('/auth/reset-password', payload);
  },
  listApplications() {
    // Temporarily backed by /products read-only stand-in
    return tenantApiClient.get('/products');
  },
};
