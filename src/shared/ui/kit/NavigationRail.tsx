import type { ReactNode } from 'react';
import { Button } from './Button';
import { Surface } from './Surface';
import './ui.css';

export interface NavigationRailItem {
  label: string;
  badge?: string;
  active?: boolean;
}

export interface NavigationRailProps {
  title?: ReactNode;
  fabLabel?: string;
  items: NavigationRailItem[];
}

export function NavigationRail({ title, fabLabel = 'Add', items }: NavigationRailProps) {
  return (
    <Surface className="lo-navrail">
      {title}
      <div className="lo-navrail__fab">
        <Button>{fabLabel}</Button>
      </div>
      <div className="lo-navrail__items">
        {items.map((item) => (
          <div key={item.label} className={`lo-navrail__item ${item.active ? 'lo-navrail__item--active' : ''}`}>
            <span>{item.label}</span>
            {item.badge ? <span className="lo-navrail__badge">{item.badge}</span> : null}
          </div>
        ))}
      </div>
    </Surface>
  );
}
