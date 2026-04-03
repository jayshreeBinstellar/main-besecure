import React, { Suspense } from 'react';
import RouteConstants from "../../routes/routeConsts";

const Dashboard = React.lazy(() => import("./Pages/Dashboard/Dashboard"));
const Tenants = React.lazy(() => import("./Pages/Tenants/Tenants"));
const Profile = React.lazy(() => import("./Pages/Profile/Profile"));
const Settings = React.lazy(() => import("./Pages/Settings/Settings"));

export const DashboardRouteConfig = [
  {
    path: RouteConstants.DASHBOARD,
    element: <Dashboard />,
  },
  {
    path: RouteConstants.TENANTS,
    element: <Tenants />,
  },
  {
    path: RouteConstants.PROFILE,
    element: <Profile />,
  },
  {
    path: RouteConstants.SETTINGS,
    element: <Settings />,
  },
];
