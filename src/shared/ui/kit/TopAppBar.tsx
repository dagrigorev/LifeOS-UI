import type { ReactNode } from 'react';
import './ui.css';

export interface TopAppBarProps {
  brand: string;
  actions?: ReactNode;
}

export function TopAppBar({ brand, actions }: TopAppBarProps) {
  return (
    <div className="lo-topbar">
      <div className="lo-topbar__brand">
        <span className="lo-topbar__badge" aria-hidden="true" />
        <span>{brand}</span>
      </div>
      {actions ? <div className="lo-topbar__actions">{actions}</div> : null}
    </div>
  );
}
