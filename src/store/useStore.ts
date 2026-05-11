import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  isPremium: boolean;
  dailyUsage: number;
  autopilotEnabled: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
    }),
    {
      name: 'auth-storage',
    }
  )
);

interface AppState {
  businesses: any[];
  tasks: any[];
  logs: any[];
  content: any[];
  setBusinesses: (businesses: any[]) => void;
  setTasks: (tasks: any[]) => void;
  setLogs: (logs: any[]) => void;
  setContent: (content: any[]) => void;
  addLog: (log: any) => void;
}

export const useAppStore = create<AppState>((set) => ({
  businesses: [],
  tasks: [],
  logs: [],
  content: [],
  setBusinesses: (businesses) => set({ businesses }),
  setTasks: (tasks) => set({ tasks }),
  setLogs: (logs) => set({ logs }),
  setContent: (content) => set({ content }),
  addLog: (log) => set((state) => ({ logs: [log, ...state.logs] })),
}));
