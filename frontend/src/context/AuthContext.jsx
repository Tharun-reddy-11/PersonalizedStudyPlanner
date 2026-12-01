import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('learnova_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('learnova_token') || null);
  const [loading, setLoading] = useState(false);

  // Sync token in localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('learnova_token', token);
    } else {
      localStorage.removeItem('learnova_token');
    }
  }, [token]);

  // Sync user in localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('learnova_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('learnova_user');
    }
  }, [user]);

  const login = (authData) => {
    // authData contains: { token, user: { id, fullName, email, avatarUrl, ... } }
    setToken(authData.token);
    setUser(authData.user);
    localStorage.setItem('learnova_token', authData.token);
    localStorage.setItem('learnova_user', JSON.stringify(authData.user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('learnova_token');
    localStorage.removeItem('learnova_user');
  };

  // Immediate update of current user profile (for Name & Avatar updates)
  const updateUser = (fields) => {
    setUser((prev) => {
      const updated = { ...prev, ...fields };
      localStorage.setItem('learnova_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        setLoading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
