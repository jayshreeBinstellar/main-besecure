/**
 * @file functions.ts
 * @description Cookie management and other utility functions.
 */

import { AUTH_COOKIES } from "./Constants/constants";

/**
 * Retrieves the value of a specified cookie, parsing JSON if applicable.
 */
export function getCookie(name: string): any {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    const c = ca[i].trim();
    if (c.indexOf(nameEQ) === 0) {
      const value = c.substring(nameEQ.length, c.length);
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
  }
  return null;
}

/**
 * Deletes a specified cookie.
 */
export function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

/**
 * Sets a cookie with the specified name and value.
 */
export function setCookie(name: string, value: any, days: number) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  const stringValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
  document.cookie = `${name}=${stringValue}; ${expires}; path=/`;
}

/**
 * Standardized logout redirection.
 */
export function redirectToLogin() {
  deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
  const basePath = (import.meta as any).env?.VITE_APP_BASE_PATH || '/';
  const redirect = window.location.origin + (basePath.endsWith('/') ? basePath : basePath + '/') + 'login';
  window.location.replace(redirect);
}
