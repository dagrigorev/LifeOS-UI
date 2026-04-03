import type { HTMLAttributes } from 'react';
import { cn } from '../foundations/utils';
import './ui.css';

export interface MetricTileProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  hint?: string;
}

export function MetricTile({ label, value, hint, className, ...props }: MetricTileProps) {
  return (
    <div className={cn('lo-metric', className)} {...props}>
      <span className="lo-metric__label">{label}</span>
      <p className="lo-metric__value">{value}</p>
      {hint ? <p className="lo-metric__hint">{hint}</p> : null}
    </div>
  );
}
