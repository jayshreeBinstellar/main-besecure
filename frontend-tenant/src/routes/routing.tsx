import React from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RouteConstants from "./routeConsts";

// Layouts
import AuthLayout from "../components/layout/AuthLayout/AuthLayout";
import MainLayout from "../components/layout/MainLayout/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

// Route configuration modules
import { AuthRouteConfig } from "../modules/Authentication/AuthenticationRouteConfig";
import { DashboardRouteConfig } from "../modules/Dashboard/DashboardRouteConfig";

const Routing: React.FC = () => {
  const routes = useRoutes([
    {
      element: <AuthLayout />,
      children: [...AuthRouteConfig],
    },
    {
      element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
      children: [...DashboardRouteConfig],
    },
    {
      path: "*",
      element: <Navigate to={RouteConstants.DASHBOARD} replace />,
    },
  ]);

  return routes;
};

export default Routing;
