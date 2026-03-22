import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  role: null, // 'resident' | 'guard' | 'admin'
  phone: '',

  setPhone: (phone) => set({ phone }),
  setRole: (role) => set({ role }),
  login: (user, role) => set({ isAuthenticated: true, user, role }),
  logout: () => set({ isAuthenticated: false, user: null, role: null, phone: '' }),
}));
