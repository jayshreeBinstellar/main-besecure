import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCookie, setCookie, deleteCookie } from '../utils/functions';
import { AUTH_COOKIES } from '../utils/Constants/constants';

interface AuthContextType {
  user: any;
  token: string | null;
  login: (token: string, user: any) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize from cookies/localStorage
  useEffect(() => {
    const authData = getCookie(AUTH_COOKIES.AUTH_TOKEN);
    const storedToken = typeof authData === 'object' ? authData?.token : authData;
    const storedUser = localStorage.getItem('tenant_user');
    
    if (storedToken) {
      setToken(storedToken);
      if (storedUser) setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (newToken: string, newUser: any) => {
    setToken(newToken);
    setUser(newUser);
    // Store token in cookie
    setCookie(AUTH_COOKIES.AUTH_TOKEN, { token: newToken }, 7);
    // Store user in localStorage
    localStorage.setItem('tenant_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
    localStorage.removeItem('tenant_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
