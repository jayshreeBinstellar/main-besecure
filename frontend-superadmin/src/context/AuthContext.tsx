import React, { createContext, useContext, useState, useEffect } from 'react';
import { AUTH_COOKIES } from '../utils/Constants/constants';
import { getCookie, setCookie, deleteCookie } from '../utils/functions';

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
    const [token, setToken] = useState<string | null>(sessionStorage.getItem('superadmin_token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            const cookieData = getCookie(AUTH_COOKIES.AUTH_TOKEN);
            const currentToken = typeof cookieData === 'object' && cookieData !== null ? cookieData.token : cookieData;
            
            if (currentToken) {
                setToken(currentToken);
                setUser(JSON.parse(sessionStorage.getItem('superadmin_user') || 'null'));
            } else {
                setToken(null);
                setUser(null);
                sessionStorage.removeItem('superadmin_user');
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = (newToken: string, newUser: any) => {
        setCookie(AUTH_COOKIES.AUTH_TOKEN, { token: newToken }, 7); // Store token in cookie
        setToken(newToken);
        setUser(newUser);
        sessionStorage.setItem('superadmin_user', JSON.stringify(newUser));
    };

    const logout = () => {
        deleteCookie(AUTH_COOKIES.AUTH_TOKEN);
        setToken(null);
        setUser(null);
        sessionStorage.removeItem('superadmin_user');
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

