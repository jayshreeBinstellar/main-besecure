import apiClient from '../../interceptor/apiClient';

export const superAdminApi = {
  login(payload: { email: string; password: string }) {
    return apiClient.post('/auth/login', payload);
  },
  verifyOtp(payload: { email: string; otp: string }) {
    return apiClient.post('/auth/verify-otp', payload);
  },
  forgotPassword(email: string) {
    return apiClient.post('/auth/forgot-password', { email });
  },
  verifyResetOtp(payload: { email: string; otp: string }) {
    return apiClient.post('/auth/verify-reset-otp', payload);
  },
  resetPassword(payload: { email: string; resetToken: string; newPassword: string }) {
    return apiClient.post('/auth/reset-password', payload);
  },
  toggle2fa(enabled: boolean) {
    return apiClient.post('/auth/toggle-2fa', { enabled });
  },

  listTenants() {
    return apiClient.get('/tenants');
  },
  createTenant(payload: any) {
    return apiClient.post('/tenants', payload);
  },
  updateTenant(id: string, payload: any) {
    return apiClient.patch(`/tenants/${id}`, payload);
  },
  deleteTenant(id: string) {
    return apiClient.delete(`/tenants/${id}`);
  },
  exportTenantsExcel() {
    return apiClient.get('/tenants/export/excel', { responseType: 'blob' });
  },
  exportTenantsPdf() {
    return apiClient.get('/tenants/export/pdf', { responseType: 'blob' });
  },
};

