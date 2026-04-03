import React from 'react';
import RouteConstants from "../../routes/routeConsts";

const Dashboard = React.lazy(() => import("./Pages/Dashboard/Dashboard"));
const Profile = React.lazy(() => import("./Pages/Profile/Profile"));
const Settings = React.lazy(() => import("./Pages/Settings/Settings"));
const Employees = React.lazy(() => import("./Pages/Employees/Employees"));
const Applications = React.lazy(() => import("./Pages/Applications/Applications"));

export const DashboardRouteConfig = [
  {
    path: RouteConstants.DASHBOARD,
    element: <Dashboard />,
  },
  {
    path: RouteConstants.PROFILE,
    element: <Profile />,
  },
  {
    path: RouteConstants.SETTINGS,
    element: <Settings />,
  },
  {
    path: RouteConstants.EMPLOYEES,
    element: <Employees />,
  },
  {
    path: RouteConstants.APPLICATIONS,
    element: <Applications />,
  },
];
