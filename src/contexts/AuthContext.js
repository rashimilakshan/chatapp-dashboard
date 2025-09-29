'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { users } from '@/data/users';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('ehrUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const hasPermission = (permission) => {
  if (!user) return false;

  // role-based "all"
  if (user.permissions?.includes('all')) return true;

  // check page access
  if (user.pageAccess?.includes(permission)) return true;

  return false;
};


  const login = async (email, password) => {
    // Find user in our data
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      // Update last login
      const userWithLogin = {
        ...foundUser,
        lastLogin: new Date().toISOString()
      };
      
      setUser(userWithLogin);
      localStorage.setItem('ehrUser', JSON.stringify(userWithLogin));
      return { success: true, user: userWithLogin };
    } else {
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ehrUser');
  };

  const isRole = (role) => {
    return user?.role === role;
  };

  const value = {
    user,
    login,
    logout,
    hasPermission,
    isRole,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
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