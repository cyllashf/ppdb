// src/context/AdminAuthContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginAdmin, getCurrentAdmin, logoutAdmin } from '../services/ppdbApi';
import {
  getStoredToken,
  setStoredAuth,
  clearStoredAuth,
  USER_STORAGE_KEY,
} from '../services/apiClient';

const AdminAuthContext = createContext();

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    if (raw.startsWith('{')) return JSON.parse(raw);
    return { username: raw, fullName: raw, role: raw === 'panitia' ? 'panitia' : 'admin' };
  } catch {
    return null;
  }
};

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [adminUser, setAdminUser] = useState(() => readStoredUser());
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => Boolean(getStoredToken()));
  const [isCheckingAuth, setIsCheckingAuth] = useState(() => Boolean(getStoredToken()));

  const resetAuth = useCallback(() => {
    clearStoredAuth();
    setToken(null);
    setAdminUser(null);
    setIsAdminLoggedIn(false);
    setIsCheckingAuth(false);
  }, []);

  useEffect(() => {
    const handleExpired = () => {
      resetAuth();
    };
    window.addEventListener('rafi:auth-expired', handleExpired);
    return () => window.removeEventListener('rafi:auth-expired', handleExpired);
  }, [resetAuth]);

  useEffect(() => {
    let cancelled = false;
    const verifySession = async () => {
      const existingToken = getStoredToken();
      if (!existingToken) {
        if (!cancelled) setIsCheckingAuth(false);
        return;
      }

      try {
        const res = await getCurrentAdmin();
        if (!cancelled && res?.data) {
          setAdminUser(res.data);
          setStoredAuth(existingToken, res.data);
          setIsAdminLoggedIn(true);
        }
      } catch (err) {
        // Hanya sesi yang ditolak server yang dihapus. Gangguan jaringan/server
        // tidak membuat petugas logout; dashboard menampilkan pesan errornya.
        if (!cancelled && err?.status === 401) {
          resetAuth();
        }
      } finally {
        if (!cancelled) setIsCheckingAuth(false);
      }
    };

    verifySession();
    return () => {
      cancelled = true;
    };
  }, [resetAuth]);

  const login = async (username, password) => {
    try {
      const res = await loginAdmin({
        username: username.trim(),
        password,
      });

      const nextToken = res?.data?.token;
      const nextUser = res?.data?.user;

      if (!nextToken || !nextUser) {
        return {
          success: false,
          message: 'Respons autentikasi tidak valid dari server.',
        };
      }

      setStoredAuth(nextToken, nextUser);
      setToken(nextToken);
      setAdminUser(nextUser);
      setIsAdminLoggedIn(true);
      setIsCheckingAuth(false);

      return { success: true, user: nextUser };
    } catch (err) {
      return {
        success: false,
        message: err?.message || 'Username atau kata sandi tidak sesuai. Silakan periksa kembali!',
      };
    }
  };

  const logout = async () => {
    try {
      if (getStoredToken()) {
        await logoutAdmin();
      }
    } catch {
      // Tetap lanjutkan pembersihan sesi lokal meski endpoint logout gagal
    } finally {
      resetAuth();
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        isAdminLoggedIn,
        isCheckingAuth,
        adminUser,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
