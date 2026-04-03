import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SessionState {
  userId: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  onboardingCompleted: boolean;

  // Actions
  login: (payload: {
    userId: string;
    accessToken: string;
    refreshToken: string;
  }) => void;
  logout: () => void;
  completeOnboarding: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      userId: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      onboardingCompleted: false,

      login: ({ userId, accessToken, refreshToken }) => {
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        set({ userId, accessToken, refreshToken, isAuthenticated: true });
      },

      logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        set({
          userId: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },

      completeOnboarding: () => set({ onboardingCompleted: true }),
    }),
    {
      name: 'lifeos-session',
      partialize: (s) => ({
        userId: s.userId,
        accessToken: s.accessToken,
        refreshToken: s.refreshToken,
        isAuthenticated: s.isAuthenticated,
        onboardingCompleted: s.onboardingCompleted,
      }),
    },
  ),
);
