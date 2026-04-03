import RouteConstants from "../../routes/routeConsts";
import { Login } from "./Pages/Login/Login";
import { Signup } from "./Pages/Signup/Signup";
import { ForgotPassword } from "./Pages/ForgotPassword/ForgotPassword";
import { VerifyOtp } from "./Pages/VerifyOtp/VerifyOtp";
import { ResetPassword } from "./Pages/ResetPassword/ResetPassword";

export const AuthRouteConfig = [
  {
    path: RouteConstants.LOGIN,
    element: <Login />,
  },
  {
    path: RouteConstants.SIGNUP,
    element: <Signup />,
  },
  {
    path: RouteConstants.FORGOT_PASSWORD,
    element: <ForgotPassword />,
  },
  {
    path: RouteConstants.VERIFY_OTP,
    element: <VerifyOtp />,
  },
  {
    path: RouteConstants.RESET_PASSWORD,
    element: <ResetPassword />,
  },
];
