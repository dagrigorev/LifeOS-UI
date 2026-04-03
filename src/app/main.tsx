import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AppRouter } from './router/AppRouter';
import { useSessionStore } from './store/session';
import '../shared/ui/foundations/base.css';
import '../shared/ui/foundations/tokens.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});

function AuthListener() {
  const logout = useSessionStore((s) => s.logout);

  React.useEffect(() => {
    const handler = () => logout();
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, [logout]);

  return null;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthListener />
        <AppRouter />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'var(--lo-surface-low)',
              color: 'var(--lo-text)',
              border: '1px solid var(--lo-outline-variant)',
              borderRadius: '16px',
              boxShadow: 'var(--lo-shadow-3)',
              fontFamily: 'var(--lo-font-family)',
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
