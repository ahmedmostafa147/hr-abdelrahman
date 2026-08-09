'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export interface UserSession {
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: UserSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}

const DEFAULT_USER: UserSession = {
  name: 'عبدالرحمن الزعيم',
  email: 'abdelrahman@elzaeim.com',
  role: 'مالك النظام - المدير العام',
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: () => false,
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem('elzaeim_session');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem('elzaeim_session');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, pass: string) => {
    if (email && pass) {
      const session = { ...DEFAULT_USER, email: email.toLowerCase() };
      setUser(session);
      localStorage.setItem('elzaeim_session', JSON.stringify(session));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('elzaeim_session');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
