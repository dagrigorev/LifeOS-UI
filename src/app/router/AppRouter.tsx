import { Routes, Route, Navigate } from 'react-router-dom';
import { useSessionStore } from '../store/session';
import { LoginPage } from '../../pages/LoginPage';
import { RegisterPage } from '../../pages/RegisterPage';
import { TwoFactorPage } from '../../pages/TwoFactorPage';
import { OnboardingPage } from '../../pages/OnboardingPage';
import { TodayPage } from '../../pages/TodayPage';
import { InsightsPage } from '../../pages/InsightsPage';
import { WeeklyReviewPage } from '../../pages/WeeklyReviewPage';
import { FeedbackPage } from '../../pages/FeedbackPage';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useSessionStore((s) => s.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, onboardingCompleted } = useSessionStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!onboardingCompleted) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  const { isAuthenticated, onboardingCompleted } = useSessionStore();

  return (
    <Routes>
      {/* Public */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to={onboardingCompleted ? '/today' : '/onboarding'} replace />
          ) : (
            <LoginPage />
          )
        }
      />
      <Route
        path="/register"
        element={
          isAuthenticated ? (
            <Navigate to={onboardingCompleted ? '/today' : '/onboarding'} replace />
          ) : (
            <RegisterPage />
          )
        }
      />

      <Route
        path="/2fa"
        element={
          isAuthenticated ? (
            <Navigate to={onboardingCompleted ? '/today' : '/onboarding'} replace />
          ) : (
            <TwoFactorPage />
          )
        }
      />

      {/* Onboarding — requires auth */}
      <Route
        path="/onboarding"
        element={
          <RequireAuth>
            <OnboardingPage />
          </RequireAuth>
        }
      />

      {/* App — requires auth + onboarding */}
      <Route
        path="/today"
        element={
          <RequireOnboarding>
            <TodayPage />
          </RequireOnboarding>
        }
      />
      <Route
        path="/insights"
        element={
          <RequireOnboarding>
            <InsightsPage />
          </RequireOnboarding>
        }
      />
      <Route
        path="/review"
        element={
          <RequireOnboarding>
            <WeeklyReviewPage />
          </RequireOnboarding>
        }
      />
      <Route
        path="/feedback/:taskId"
        element={
          <RequireOnboarding>
            <FeedbackPage />
          </RequireOnboarding>
        }
      />

      {/* Default */}
      <Route
        path="*"
        element={
          <Navigate
            to={
              isAuthenticated
                ? onboardingCompleted
                  ? '/today'
                  : '/onboarding'
                : '/login'
            }
            replace
          />
        }
      />
    </Routes>
  );
}
