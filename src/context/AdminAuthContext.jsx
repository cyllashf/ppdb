// src/context/AdminAuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('rafi_admin_auth') === 'true';
  });
  const [adminUser, setAdminUser] = useState(() => {
    return localStorage.getItem('rafi_admin_user') || null;
  });

  const login = (username, password) => {
    // Kredensial default admin PPDB
    // Username: admin
    // Password: password123 (atau admin123)
    if (
      (username.trim().toLowerCase() === 'admin' && (password === 'password123' || password === 'admin123' || password === 'admin')) ||
      (username.trim().toLowerCase() === 'panitia' && password === 'panitia123')
    ) {
      setIsAdminLoggedIn(true);
      setAdminUser(username);
      localStorage.setItem('rafi_admin_auth', 'true');
      localStorage.setItem('rafi_admin_user', username);
      return { success: true };
    }
    return {
      success: false,
      message: 'Username atau kata sandi tidak sesuai. Silakan periksa kembali!',
    };
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    setAdminUser(null);
    localStorage.removeItem('rafi_admin_auth');
    localStorage.removeItem('rafi_admin_user');
  };

  return (
    <AdminAuthContext.Provider value={{ isAdminLoggedIn, adminUser, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);

