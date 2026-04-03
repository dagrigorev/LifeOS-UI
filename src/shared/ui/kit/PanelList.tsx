import type { ReactNode } from 'react';
import './ui.css';

export interface PanelListItem {
  title: string;
  meta?: string;
  end?: ReactNode;
}

export interface PanelListProps {
  items: PanelListItem[];
}

export function PanelList({ items }: PanelListProps) {
  return (
    <div className="lo-panel-list">
      {items.map((item) => (
        <div key={item.title} className="lo-panel-list__item">
          <div>
            <p className="lo-panel-list__title">{item.title}</p>
            {item.meta ? <p className="lo-panel-list__meta">{item.meta}</p> : null}
          </div>
          {item.end}
        </div>
      ))}
    </div>
  );
}
