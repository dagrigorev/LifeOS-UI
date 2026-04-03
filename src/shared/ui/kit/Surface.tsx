import type { HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../foundations/utils';
import './ui.css';

export type SurfaceTone = 'default' | 'primary' | 'secondary' | 'tertiary';
export type SurfaceVariant = 'elevated' | 'filled';

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  tone?: SurfaceTone;
  variant?: SurfaceVariant;
}

export function Surface({ className, tone = 'default', variant = 'elevated', ...props }: PropsWithChildren<SurfaceProps>) {
  return (
    <div
      className={cn(
        'lo-surface',
        variant === 'filled' ? 'lo-surface--filled' : 'lo-surface--elevated',
        tone === 'primary' && 'lo-surface--primary',
        tone === 'secondary' && 'lo-surface--secondary',
        tone === 'tertiary' && 'lo-surface--tertiary',
        className,
      )}
      {...props}
    />
  );
}
