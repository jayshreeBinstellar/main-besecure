/**
 * @file constant.ts
 *
 * @description
 * Defines constants for authentication-related cookies and general utility settings used in the application.
 *
 * @module Constants
 *
 * @date 2025-06-30
 * @author Binstellar
 */

export type OptionType = {
  value: string;
  label: string;
};

/* Authentication cookies */
export const AUTH_COOKIES = {
  // Key for storing the authentication token
  AUTH_TOKEN: "auth_token",
  // Key for storing refresh token
  AUTH_REFRESH_TOKEN: "auth_refresh_token",
  // Key for storing remember-me user data
  REMEMBERME: "rememeberMeUserData",
  ROLE: 'role'
};

export const UTILITY_LOCAL_STORAGE_KEY = {
  //Key to store otp expire time for counter
  OTP_TIMER_END: "otp_timer_end",
};

//Reset password otp wait time constant
export const RESEND_OTP_WAIT_TIME = 180;

export const DEFAULT_PAGE_LIMIT = 200;
export const ONLY_NUMBER_REGEX = /^\d*\.?\d*$/;

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
