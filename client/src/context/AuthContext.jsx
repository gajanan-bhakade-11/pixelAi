import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import api, { API_URL } from '../services/api';
import { fetchImageHistoryApi, deleteImageApi } from '../services/imageApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    availableCredits: 0,
    imagesProcessed: 0,
    creditsUsed: 0,
  });
  const [images, setImages] = useState([]);
  const [payments, setPayments] = useState([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const { data } = await api.get('/auth/me');
      if (data?.success && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await api.get('/users/stats');
      if (data?.success && data.stats) {
        setStats(data.stats);
      }
    } catch {
      // Ignore if unauthenticated
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const fetchHistory = useCallback(async () => {
    try {
      const data = await fetchImageHistoryApi(1, 20);
      if (data?.success && Array.isArray(data.images)) {
        setImages(data.images);
      }
    } catch {
      // Ignore if unauthenticated
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchStats();
      fetchHistory();
    } else {
      setStats({ availableCredits: 0, imagesProcessed: 0, creditsUsed: 0 });
      setImages([]);
    }
  }, [user, fetchStats, fetchHistory]);

  const loginWithGoogle = () => {
    window.location.href = `${API_URL}/auth/google`;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
      setImages([]);
      toast.success('Signed out successfully');
    } catch {
      toast.error('Failed to sign out');
    }
  };

  // Phase 3 & 4 placeholders — do not mutate real credit balances
  const deductCredits = () => true;

  const addImageToHistory = (newImage) => {
    setImages((prev) => [newImage, ...prev]);
  };

  const deleteImageFromHistory = async (id) => {
    try {
      await deleteImageApi(id);
      setImages((prev) => prev.filter((img) => (img._id || img.id) !== id));
      fetchStats();
      toast.success('Image deleted');
    } catch {
      toast.error('Failed to delete image');
    }
  };

  const purchasePackageMock = async () => {
    toast('Razorpay payments will be enabled in Phase 4.', { icon: 'ℹ️' });
    return { success: false };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        isAuthenticated: !!user,
        images,
        payments,
        authModalOpen,
        setAuthModalOpen,
        authLoading,
        loginWithGoogle,
        logout,
        refreshUser: fetchUser,
        refreshStats: fetchStats,
        deductCredits,
        addImageToHistory,
        deleteImageFromHistory,
        purchasePackageMock,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
