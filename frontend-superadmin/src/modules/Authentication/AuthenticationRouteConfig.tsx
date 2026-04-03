import RouteConstants from "../../routes/routeConsts";
import { Login } from "./Pages/Login/Login";
import { OtpLogin } from "./Pages/OtpLogin/OtpLogin";
import { ForgotPassword } from "./Pages/ForgotPassword/ForgotPassword";
import { VerifyResetOtp } from "./Pages/VerifyResetOtp/VerifyResetOtp";
import { ResetPassword } from "./Pages/ResetPassword/ResetPassword";

export const AuthRouteConfig = [
  {
    path: RouteConstants.LOGIN,
    element: <Login />,
  },
  {
    path: RouteConstants.OTP_LOGIN,
    element: <OtpLogin />,
  },
  {
    path: RouteConstants.FORGOT_PASSWORD,
    element: <ForgotPassword />,
  },
  {
    path: RouteConstants.VERIFY_RESET_OTP,
    element: <VerifyResetOtp />,
  },
  {
    path: RouteConstants.RESET_PASSWORD,
    element: <ResetPassword />,
  },
];
