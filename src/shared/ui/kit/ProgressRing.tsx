import type { CSSProperties } from 'react';
import './ui.css';

export interface ProgressRingProps {
  value: number;
  size?: number;
}

export function ProgressRing({ value, size = 80 }: ProgressRingProps) {
  const safe = Math.max(0, Math.min(100, value));
  const style = {
    width: size,
    height: size,
    background: `conic-gradient(var(--lo-primary) 0 ${safe * 3.6}deg, var(--lo-surface-high) ${safe * 3.6}deg 360deg)`,
  } satisfies CSSProperties;

  return (
    <div className="lo-progress-ring" style={style} aria-label={`Progress ${safe}%`}>
      <div className="lo-progress-ring__inner">{safe}%</div>
    </div>
  );
}
