import type { InputHTMLAttributes } from 'react';
import { cn } from '../foundations/utils';
import './ui.css';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  supportText?: string;
}

export function TextField({ label, supportText, className, id, ...props }: TextFieldProps) {
  const inputId = id ?? props.name ?? 'lifeos-field';

  return (
    <label className="lo-field" htmlFor={inputId}>
      {label ? <span className="lo-field__label">{label}</span> : null}
      <input id={inputId} className={cn('lo-field__input', className)} {...props} />
      {supportText ? <span className="lo-field__support">{supportText}</span> : null}
    </label>
  );
}
