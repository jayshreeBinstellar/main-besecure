/**
 * @file routeConsts.ts
 *
 * @description
 * Defines constants for application routes, providing a centralized location for
 * URL paths used in navigation for Tenant project.
 *
 * @module RouteConstants
 *
 * @date 2026-03-12
 * @author Binstellar
 */

class RouteConstants {
  // authentication routes
  static readonly LOGIN: string = "/login";
  static readonly SIGNUP: string = "/signup";
  static readonly FORGOT_PASSWORD: string = "/forgot-password";
  static readonly VERIFY_OTP: string = "/verify-otp";
  static readonly RESET_PASSWORD: string = "/reset-password";

  // Dashboard routes
  static readonly DASHBOARD: string = "/dashboard";
  static readonly PROFILE: string = "/dashboard/profile";
  static readonly SETTINGS: string = "/dashboard/settings";
  static readonly EMPLOYEES: string = "/dashboard/employees";
  static readonly APPLICATIONS: string = "/dashboard/applications";
}

export default RouteConstants;
