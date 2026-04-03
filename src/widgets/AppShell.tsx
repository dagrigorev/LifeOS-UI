import { useNavigate, useLocation } from 'react-router-dom';
import { TopAppBar } from '../shared/ui/kit/TopAppBar';
import { useSessionStore } from '../app/store/session';
import type { ReactNode } from 'react';
import './AppShell.css';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Сегодня', path: '/today', icon: '☀️' },
  { label: 'Инсайты', path: '/insights', icon: '💡' },
  { label: 'Неделя', path: '/review', icon: '📊' },
];

interface AppShellProps {
  children: ReactNode;
  title?: string;
}

export function AppShell({ children, title = 'LifeOS' }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useSessionStore((s) => s.logout);

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <TopAppBar
          brand={title}
          actions={
            <button className="app-shell__logout" onClick={logout} title="Выйти">
              ↩
            </button>
          }
        />
      </header>

      <main className="app-shell__main">{children}</main>

      <nav className="app-shell__bottom-nav">
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              className={`bottom-nav__item ${active ? 'bottom-nav__item--active' : ''}`}
              onClick={() => navigate(item.path)}
              aria-current={active ? 'page' : undefined}
            >
              <span className="bottom-nav__icon">{item.icon}</span>
              <span className="bottom-nav__label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
