
import { create } from 'zustand'
import { User } from './types'

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  isDarkMode: boolean;
  setUser: (user: User | null) => void;
  toggleDarkMode: () => void;
  setAuthenticated: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  isDarkMode: false,
  setUser: (user) => set({ user }),
  toggleDarkMode: () => set((state) => {
    const newMode = !state.isDarkMode
    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    return { isDarkMode: newMode }
  }),
  setAuthenticated: (value) => set({ isAuthenticated: value }),
}))
