import { create } from 'zustand';

export const useAdminStore = create((set) => ({
  societyName: 'Green Valley Residency',
  totalSlots: 120,
  occupiedSlots: 34,
  guardsOnDuty: 3,
  overstayThreshold: 30, // minutes

  settings: {
    maxPassDuration: 8, // hours
    maxSimultaneousPasses: 3,
    autoExpire: true,
    notifyOnEntry: true,
    notifyOnExpiry: true,
    notifyOnOverstay: true,
  },

  updateSettings: (updates) =>
    set((state) => ({
      settings: { ...state.settings, ...updates },
    })),

  setOverstayThreshold: (threshold) => set({ overstayThreshold: threshold }),
}));
