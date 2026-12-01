import { create } from 'zustand';
import { authService } from '@/services/auth.service';
import { storage } from '@/utils/storage';
import { extractErrorMessage } from '@/utils/error';
import { LoginRequest, RegisterRequest, User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

  // Actions
  initialize: () => Promise<void>;
  login: (data: LoginRequest) => Promise<User>;
  register: (data: RegisterRequest) => Promise<User>;
  logout: () => void;
  setUser: (user: User | null) => void;
  refreshProfile: () => Promise<User | null>;

  // Role helpers
  isBuyer: () => boolean;
  isSeller: () => boolean;
  isSuperadmin: () => boolean;
  getDefaultRedirectPath: () => string;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: storage.getUser(),
  token: storage.getAccessToken(),
  isAuthenticated: Boolean(storage.getAccessToken()),
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    const token = storage.getAccessToken();
    const storedUser = storage.getUser();

    if (!token) {
      set({ user: null, token: null, isAuthenticated: false, isInitialized: true });
      return;
    }

    // Temporarily assume authenticated from cache for fast render
    set({ user: storedUser, token, isAuthenticated: true });

    try {
      const response = await authService.getMe();
      if (response.data) {
        storage.setUser(response.data);
        set({ user: response.data, isAuthenticated: true, isInitialized: true });
      } else {
        set({ isInitialized: true });
      }
    } catch {
      // If fetching me fails, check if token still valid or clear
      // If error is 401, apiClient will try refresh. If that fails too, clear
      if (!storage.getAccessToken()) {
        set({ user: null, token: null, isAuthenticated: false, isInitialized: true });
      } else {
        set({ isInitialized: true });
      }
    }
  },

  login: async (data: LoginRequest) => {
    set({ isLoading: true });
    try {
      const res = await authService.login(data);
      const authData = res.data;

      storage.setAccessToken(authData.access_token);
      storage.setRefreshToken(authData.refresh_token);
      storage.setUser(authData.user);

      set({
        user: authData.user,
        token: authData.access_token,
        isAuthenticated: true,
        isLoading: false,
      });

      return authData.user;
    } catch (err) {
      set({ isLoading: false });
      throw new Error(extractErrorMessage(err, 'Gagal masuk. Periksa email dan password Anda.'));
    }
  },

  register: async (data: RegisterRequest) => {
    set({ isLoading: true });
    try {
      // Rule: Public registration is always for BUYER
      const payload: RegisterRequest = {
        ...data,
        role: 'BUYER' as UserRole,
      };

      const res = await authService.register(payload);
      const authData = res.data;

      storage.setAccessToken(authData.access_token);
      storage.setRefreshToken(authData.refresh_token);
      storage.setUser(authData.user);

      set({
        user: authData.user,
        token: authData.access_token,
        isAuthenticated: true,
        isLoading: false,
      });

      return authData.user;
    } catch (err) {
      set({ isLoading: false });
      throw new Error(extractErrorMessage(err, 'Pendaftaran gagal. Periksa data Anda.'));
    }
  },

  logout: () => {
    storage.clearAuth();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },

  setUser: (user) => {
    if (user) {
      storage.setUser(user);
    } else {
      storage.removeUser();
    }
    set({ user });
  },

  refreshProfile: async () => {
    try {
      const res = await authService.getMe();
      if (res.data) {
        storage.setUser(res.data);
        set({ user: res.data });
        return res.data;
      }
      return null;
    } catch {
      return null;
    }
  },

  isBuyer: () => {
    const role = get().user?.role;
    return role === 'BUYER';
  },

  isSeller: () => {
    const role = get().user?.role;
    return role === 'SELLER';
  },

  isSuperadmin: () => {
    const role = get().user?.role;
    return role === 'SUPERADMIN';
  },

  getDefaultRedirectPath: () => {
    const role = get().user?.role;
    if (role === 'SUPERADMIN') return '/admin';
    if (role === 'SELLER') return '/seller';
    return '/'; // BUYER goes to marketplace home
  },
}));

// Global listener for session expiry
if (typeof window !== 'undefined') {
  window.addEventListener('auth:expired', () => {
    useAuthStore.getState().logout();
  });
}
