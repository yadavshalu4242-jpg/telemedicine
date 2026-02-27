import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'patient' | 'doctor' | 'admin';

interface User {
  id: string;
  name: string;
  phone: string;
  village?: string;
  healthId?: string;
  role: UserRole;
  specialization?: string; // For doctors
  licenseNumber?: string; // For doctors
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, password: string) => Promise<boolean>;
  register: (name: string, phone: string, password: string, role: UserRole, additionalData?: any) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('graminseva_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const register = async (
    name: string, 
    phone: string, 
    password: string, 
    role: UserRole,
    additionalData?: any
  ): Promise<boolean> => {
    try {
      // Mock registration - store in localStorage
      const users = JSON.parse(localStorage.getItem('graminseva_users') || '[]');
      
      // Check if phone already exists
      if (users.find((u: any) => u.phone === phone)) {
        return false;
      }

      const newUser: User = {
        id: `${role.toUpperCase()}${Date.now()}`,
        name,
        phone,
        role,
        ...(role === 'patient' && {
          village: additionalData?.village,
          healthId: `45-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`
        }),
        ...(role === 'doctor' && {
          specialization: additionalData?.specialization,
          licenseNumber: `DOC-${Math.floor(10000 + Math.random() * 90000)}`
        })
      };

      users.push({ ...newUser, password });
      localStorage.setItem('graminseva_users', JSON.stringify(users));
      localStorage.setItem('graminseva_user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('graminseva_users') || '[]');
      const foundUser = users.find((u: any) => u.phone === phone && u.password === password);
      
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        localStorage.setItem('graminseva_user', JSON.stringify(userWithoutPassword));
        setUser(userWithoutPassword);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('graminseva_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
