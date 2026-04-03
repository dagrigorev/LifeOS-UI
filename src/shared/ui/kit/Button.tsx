import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '../foundations/utils';
import './ui.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'tonal' | 'outlined' | 'text';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ className, variant = 'filled', size = 'md', type = 'button', ...props }: PropsWithChildren<ButtonProps>) {
  return <button type={type} className={cn('lo-button', `lo-button--${variant}`, `lo-button--${size}`, className)} {...props} />;
}
