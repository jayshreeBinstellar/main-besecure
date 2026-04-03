import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import RouteConstants from '../../routes/routeConsts';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { token } = useAppSelector((state: any) => state.auth);

  if (!token) {
    return <Navigate to={RouteConstants.LOGIN} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
