import type { ReactNode } from 'react';
import './ui.css';

export interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function SectionHeader({ title, description, actions }: SectionHeaderProps) {
  return (
    <div className="lo-section-header">
      <div>
        <h2 className="lo-section-header__title">{title}</h2>
        {description ? <p className="lo-section-header__description">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}
