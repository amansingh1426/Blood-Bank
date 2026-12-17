import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'donor' | 'hospital' | 'admin';
  bloodType?: string;
  phone?: string;
  location?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: any) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem('bloodSession');
    if (!token) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    fetch('/api/users/profile', {
      signal: controller.signal,
      headers: { Authorization: 'Bearer ' + token },
    }).then(async response => {
      if (response.ok) {
        const profile = await response.json();
        if (!controller.signal.aborted) setUser(profile);
      } else if (!controller.signal.aborted) {
        sessionStorage.removeItem('bloodSession');
      }
    }).catch(() => {
      if (!controller.signal.aborted) setUser(null);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, []);

  const authenticate = async (action: 'login' | 'register', data: unknown) => {
    try {
      const response = await fetch('/api/auth/' + action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) return false;
      const { user, token } = await response.json();
      sessionStorage.setItem('bloodSession', token);
      setUser(user);
      return true;
    } catch {
      return false;
    }
  };

  const login = (email: string, password: string) => authenticate('login', { email, password });
  const register = (data: unknown) => authenticate('register', data);
  const logout = () => {
    sessionStorage.removeItem('bloodSession');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};