/**
 * @file apiClient.ts
 * @description Centralized Axios instances with interceptors for authentication and encryption.
 */

import axios from "axios";
import { getCookie, redirectToLogin } from "../utils/functions";
import { AUTH_COOKIES } from "../utils/Constants/constants";
import { encryptPayload, decryptPayload } from "../utils/crypto";
import { getSuperAdminApiBaseUrl, getTenantApiBaseUrl } from "../services/api/urls";

const isEncryptionEnabled = (import.meta as any).env.VITE_APP_API_ENCRYPTION_ENABLED === "true";

/**
 * Tenant API Client
 */
export const tenantApiClient = axios.create({
  baseURL: getTenantApiBaseUrl(),
});

/**
 * Super Admin API Client (for tenant registration, status checks, etc.)
 */
export const superAdminApiClient = axios.create({
  baseURL: getSuperAdminApiBaseUrl(),
});

// Helper to attach interceptors
const attachInterceptors = (instance: any) => {
  // Request Interceptor
  instance.interceptors.request.use(
    (config: any) => {
      // 1. Authentication
      const authData = getCookie(AUTH_COOKIES.AUTH_TOKEN);
      const token = typeof authData === 'object' ? authData?.token : authData;
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      // 2. Encryption
      if (isEncryptionEnabled && config.data && !(config.data instanceof FormData)) {
        config.data = {
          encryptedData: encryptPayload(config.data),
        };
      }

      return config;
    },
    (error: any) => Promise.reject(error)
  );

  // Response Interceptor
  instance.interceptors.response.use(
    (response: any) => {
      let { data } = response;

      // 1. Decryption
      if (isEncryptionEnabled && data && data.encryptedData) {
        data = decryptPayload(data.encryptedData);
      }

      // 2. UNWRAP standardized response structure: { meta, data, statusCode }
      if (data && typeof data === 'object' && data.meta && 'data' in data && data.statusCode) {
        console.log(`[Tenant API] Unwrapping standardized response from ${response.config.url}`);
        return { ...response, data: data.data };
      }

      return { ...response, data };
    },
    (error: any) => {
      // 2. Global Error Handling (401 Unauthorized)
      if (error.response?.status === 401) {
        console.warn(`[API 401] Unauthorized on ${error.config?.url}. Path: ${window.location.pathname}`);
        const currentPath = window.location.pathname.replace(/\/$/, "");
        if (currentPath !== "/login" && currentPath !== "") {
          redirectToLogin();
        } else {
          console.log("Already on login page, skipping auto-redirect.");
        }
      }
      return Promise.reject(error);
    }
  );
};

// Initialize interceptors
attachInterceptors(tenantApiClient);
attachInterceptors(superAdminApiClient);
