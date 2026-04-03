/**
 * @file apiClient.ts
 * @description Customized Axios instance with interceptors for auth, encryption, and error handling.
 */

import axios from "axios";
import type { AxiosResponse, AxiosInstance, AxiosError } from "axios";
import { AUTH_COOKIES } from "../utils/Constants/constants";
import { getCookie, setCookie, redirectToLogin } from "../utils/functions";
import { decryptWithHMAC, encryptWithHMAC } from "../utils/crypto";
import store from "../redux/store";
import { showToast } from "../redux/slices/UI/uiSlice";

interface ApiError {
  statusCode: number;
  message: string;
}

function getBaseDomain(): string {
  const envBase = (import.meta as any).env?.VITE_BASE_DOMAIN;
  const hostname = window.location.hostname;
  const parts = hostname.split(".");
  if (parts.length >= 2) {
    return parts.slice(-2).join(".");
  }
  return hostname;
}

function getSuperAdminApiUrl(): string {
  const envUrl = (import.meta as any).env?.VITE_SUPERADMIN_API_URL;
  if (envUrl) return envUrl.endsWith('/api/v1') ? envUrl : `${envUrl}/api/v1`;

  const baseDomain = getBaseDomain();
  const port = (import.meta as any).env?.VITE_SUPERADMIN_API_PORT || '3001';
  return `http://${baseDomain}:${port}/api/v1`;
}

const apiClient: AxiosInstance = axios.create({
  baseURL: getSuperAdminApiUrl(),
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const authToken = getCookie(AUTH_COOKIES.AUTH_TOKEN);
    if (authToken) {
      config.headers["Authorization"] = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
apiClient.interceptors.response.use(
  <T>(response: AxiosResponse<T>) => {
    let { data, config } = response;
    
    // If it's a blob/binary response, return as is
    if (config.responseType === 'blob' || config.responseType === 'arraybuffer') {
      return response;
    }
    
    // Decrypt if needed (logic preserved from original)
    // if ((import.meta as any).env?.VITE_APP_API_ENCRYPTION_ENABLED === "true") { data = decrypt(data); }

    if (data && typeof data === 'object' && 'meta' in data && 'data' in data && 'statusCode' in data) {
      return { ...response, data: data.data };
    }

    return { ...response, data };
  },
  async (error: AxiosError<any>) => {
    const originalRequest: any = error.config;
    const isAuthEndpoint = originalRequest.url?.includes('/auth/login') || 
                           originalRequest.url?.includes('/auth/verify-otp') ||
                           originalRequest.url?.includes('/auth/forgot-password') ||
                           originalRequest.url?.includes('/auth/verify-reset-otp') ||
                           originalRequest.url?.includes('/auth/reset-password');

    if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getCookie(AUTH_COOKIES.AUTH_REFRESH_TOKEN);
      
      if (!refreshToken) {
        redirectToLogin();
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(`${getSuperAdminApiUrl()}/auth/token/refresh`, {
          refreshToken,
        });

        // Backend returns: { meta, data: { accessToken, refreshToken, ... }, statusCode }
        const { accessToken, refreshToken: newRefreshToken } = response.data.data;
        
        setCookie(AUTH_COOKIES.AUTH_TOKEN, accessToken, 1);
        setCookie(AUTH_COOKIES.AUTH_REFRESH_TOKEN, newRefreshToken, 7);
        
        processQueue(null, accessToken);
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        redirectToLogin();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    const errorData = error?.response?.data || error.message;
    
    // Only show global toast if it's not an auth endpoint (those are handled locally)
    if (!isAuthEndpoint) {
      store.dispatch(showToast({
        severity: 'error',
        summary: 'Server Error',
        detail: typeof errorData === 'string' ? errorData : errorData.message || 'An unexpected error occurred',
        life: 5000
      }));
    }

    return Promise.reject(errorData);
  },
);

export default apiClient;
