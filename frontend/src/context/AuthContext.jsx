import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { authApi } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(() => {
    const t = localStorage.getItem('accessToken');
    if (t) window.__authAccessToken = t;
    return t;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const setTokens = useCallback((token, expiresIn) => {
    if (token) {
      window.__authAccessToken = token;
      localStorage.setItem('accessToken', token);
      if (expiresIn) {
        const expiresAt = Date.now() + expiresIn * 1000;
        localStorage.setItem('accessTokenExpiresAt', String(expiresAt));
      }
    } else {
      window.__authAccessToken = null;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('accessTokenExpiresAt');
    }
    setAccessToken(token);
  }, []);

  const refreshAccessToken = useCallback(async () => {
    try {
      const data = await authApi.refresh();
      setTokens(data.accessToken, data.expiresIn);
      return data.accessToken;
    } catch (e) {
      setUser(null);
      setTokens(null);
      return null;
    }
  }, [setTokens]);

  const fetchUser = useCallback(async () => {
    if (!accessToken) {
      setLoading(false);
      return;
    }
    window.__authAccessToken = accessToken;
    try {
      const { user: u } = await authApi.me();
      setUser(u);
      setError(null);
    } catch (e) {
      if (e.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) {
          const { user: u } = await authApi.me();
          setUser(u);
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, [accessToken, refreshAccessToken]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (!accessToken) return;
    const expiresAt = localStorage.getItem('accessTokenExpiresAt');
    if (!expiresAt) return;
    const remaining = Number(expiresAt) - Date.now() - 60 * 1000; // refresh 1 min before expiry
    if (remaining <= 0) {
      refreshAccessToken();
      return;
    }
    const t = setTimeout(refreshAccessToken, remaining);
    return () => clearTimeout(t);
  }, [accessToken, refreshAccessToken]);

  const login = useCallback(async (email, password) => {
    setError(null);
    const data = await authApi.login({ email, password });
    setTokens(data.accessToken, data.expiresIn);
    setUser(data.user);
    return data;
  }, [setTokens]);

  const signup = useCallback(async (email, password, name) => {
    setError(null);
    const data = await authApi.signup({ email, password, name });
    setTokens(data.accessToken, data.expiresIn);
    setUser(data.user);
    return data;
  }, [setTokens]);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setTokens(null);
    }
  }, [setTokens]);

  const updateProfile = useCallback(async (updates) => {
    const data = await authApi.updateProfile(updates);
    setUser(data.user);
    return data;
  }, []);

  const value = {
    user,
    loading,
    error,
    setError,
    login,
    signup,
    logout,
    updateProfile,
    refreshAccessToken,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
