import { create } from 'zustand';
import { mockPasses } from '../utils/mockData';

export const usePassStore = create((set, get) => ({
  passes: mockPasses,
  loading: false,

  addPass: (pass) => set((state) => ({ passes: [pass, ...state.passes] })),

  updatePass: (id, updates) =>
    set((state) => ({
      passes: state.passes.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    })),

  revokePass: (id) =>
    set((state) => ({
      passes: state.passes.map((p) => (p.id === id ? { ...p, status: 'revoked' } : p)),
    })),

  extendPass: (id, newExpiry) =>
    set((state) => ({
      passes: state.passes.map((p) =>
        p.id === id ? { ...p, expiresAt: newExpiry, status: 'active' } : p
      ),
    })),

  getActivePasses: () => get().passes.filter((p) => p.status === 'active' && new Date(p.expiresAt) > new Date()),
  getExpiredPasses: () => get().passes.filter((p) => p.status === 'expired' || new Date(p.expiresAt) <= new Date()),

  setLoading: (loading) => set({ loading }),
}));
