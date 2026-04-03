import type { HTMLAttributes, PropsWithChildren, ReactNode } from 'react';
import { Surface, type SurfaceProps } from './Surface';
import { cn } from '../foundations/utils';
import './ui.css';

export interface CardProps extends Omit<SurfaceProps, 'children' | 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  bodyClassName?: string;
  children?: ReactNode;
}

export function Card({ title, description, actions, children, className, bodyClassName, ...props }: PropsWithChildren<CardProps>) {
  return (
    <Surface className={cn('lo-card', className)} {...props}>
      {(title || description || actions) && (
        <div className="lo-card__header">
          <div>
            {title ? <h3 className="lo-card__title">{title}</h3> : null}
            {description ? <p className="lo-card__description">{description}</p> : null}
          </div>
          {actions}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </Surface>
  );
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(className)} {...props} />;
}
