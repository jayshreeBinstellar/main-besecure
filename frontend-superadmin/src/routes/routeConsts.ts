/**
 * @file routeConsts.ts
 *
 * @description
 * Defines constants for application routes, providing a centralized location for
 * URL paths used in navigation.
 *
 * @module RouteConstants
 *
 * @date 2026-03-12
 * @author Binstellar
 */

class RouteConstants {
  // authentication routes
  static readonly LOGIN: string = "/login";
  static readonly FORGOT_PASSWORD: string = "/forgot-password";
  static readonly RESET_PASSWORD: string = "/reset-password";
  static readonly OTP_LOGIN: string = "/otp";
  static readonly VERIFY_RESET_OTP: string = "/verify-reset-otp";

  // Dashboard routes
  static readonly DASHBOARD: string = "/dashboard";
  static readonly PROFILE: string = "/dashboard/profile";
  static readonly SETTINGS: string = "/dashboard/settings";
  static readonly TENANTS: string = "/dashboard/tenants";
}

export default RouteConstants;
