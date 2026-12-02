import { create } from 'zustand';

/**
 * State shared between distant parts of the page.
 * The Hero's mode switch and the Packages buttons write here;
 * the intake form (built later) reads it to prefill. `null` means not chosen yet.
 */
export const useIntakeStore = create((set) => ({
  preferredMode: null, // 'online' | 'inPerson' | null
  selectedPackage: null, // package name | null
  setPreferredMode: (mode) => set({ preferredMode: mode }),
  setSelectedPackage: (name) => set({ selectedPackage: name }),
}));