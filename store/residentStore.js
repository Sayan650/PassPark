import { create } from 'zustand';
import { mockResidents } from '../utils/mockData';

export const useResidentStore = create((set) => ({
  residents: mockResidents,
  currentResident: mockResidents[0],

  setCurrentResident: (resident) => set({ currentResident: resident }),

  addResident: (resident) =>
    set((state) => ({ residents: [...state.residents, resident] })),

  updateResident: (id, updates) =>
    set((state) => ({
      residents: state.residents.map((r) => (r.id === id ? { ...r, ...updates } : r)),
    })),

  removeResident: (id) =>
    set((state) => ({
      residents: state.residents.filter((r) => r.id !== id),
    })),
}));
