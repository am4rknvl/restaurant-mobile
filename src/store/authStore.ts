import { create } from 'zustand';
import { User } from '../types';
import { authService } from '../services/auth.service';
import * as SecureStore from 'expo-secure-store';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (value: boolean) => void;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
    // Store user data for persistence
    if (user) {
      SecureStore.setItemAsync('user', JSON.stringify(user));
    } else {
      SecureStore.deleteItemAsync('user');
    }
  },

  setAuthenticated: (value) => set({ isAuthenticated: value }),

  logout: async () => {
    await authService.logout();
    await SecureStore.deleteItemAsync('user');
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: async () => {
    try {
      const isAuth = await authService.isAuthenticated();
      if (isAuth) {
        // Restore user data from storage
        const userJson = await SecureStore.getItemAsync('user');
        if (userJson) {
          const user = JSON.parse(userJson);
          set({ user, isAuthenticated: true, isLoading: false });
        } else {
          set({ isAuthenticated: true, isLoading: false });
        }
      } else {
        set({ isAuthenticated: false, isLoading: false });
      }
    } catch (error) {
      set({ isAuthenticated: false, isLoading: false });
    }
  },
}));
