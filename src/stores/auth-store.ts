import { create } from "zustand";

interface UserInfo {
  firstName: string;
  lastName: string;
}

interface AuthState {
  apiKey: string | null;
  user: UserInfo | null;
  isAuthenticated: boolean;

 
  setApiKey: (key: string) => void;
  setUser: (user: UserInfo) => void;
  setAuth: (apiKey: string, user: UserInfo) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  apiKey: null,
  user: null,
  isAuthenticated: false,

  setApiKey: (key) => set({ apiKey: key, isAuthenticated: true }),

  setUser: (user) => set({ user }),

  setAuth: (apiKey, user) => {
    // console.log("API Key stored:", apiKey);
    // console.log("User stored:", user);
    set({
      apiKey,
      user,
      isAuthenticated: true,
    });
  },

  clearAuth: () =>
    set({
      apiKey: null,
      user: null,
      isAuthenticated: false,
    }),
}));
