import React from 'react';
import { Outlet } from 'react-router-dom';
import LanguageSelector from '../../LanguageSelector/LanguageSelector';

/**
 * AuthLayout provides the common wrapper for authentication screens.
 */
const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans relative">
      <div className="absolute top-6 right-6 z-50">
        <LanguageSelector />
      </div>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
