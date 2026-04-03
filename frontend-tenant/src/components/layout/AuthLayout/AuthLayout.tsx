import React from 'react';
import { Outlet } from 'react-router-dom';

/**
 * AuthLayout provides the common wrapper for authentication screens in Tenant.
 */
const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
