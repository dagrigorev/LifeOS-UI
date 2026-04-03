import type { HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../foundations/utils';
import './ui.css';

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'primary' | 'secondary' | 'tertiary' | 'error';
}

export function Chip({ className, tone = 'neutral', ...props }: PropsWithChildren<ChipProps>) {
  return <span className={cn('lo-chip', tone !== 'neutral' && `lo-chip--${tone}`, className)} {...props} />;
}
