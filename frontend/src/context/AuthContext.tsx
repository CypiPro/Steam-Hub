import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AuthUser } from '../types';
import { authApi, type LoginPayload } from '../api/auth.api';

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (payload: LoginPayload) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {   
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem('accessToken')
    );
    const [user, setUser] = useState<AuthUser | null>(() => {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    });

    const login = async (payload: LoginPayload) => {
        const data = await authApi.login(payload);
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.accessToken);
        setUser(data.user);
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } finally {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
            setToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider 
            value={{ 
                user, 
                token, 
                isAuthenticated: Boolean(token), 
                login, 
                logout 
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}