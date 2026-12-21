import * as React from 'react';

export type SpinnerSize = 16 | 20 | 24 | 32;

export interface SpinnerProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'color'> {
  /** 16, 20, 24 or 32 (px). Default 20. */
  size?: SpinnerSize | number;
  /** sweep: steady rotation. whip: fast swing with a pause at the end. */
  animation?: 'sweep' | 'whip';
  /** Arc color. Default FFFFFF. */
  color?: string;
  /** Track color. Default 2A2A2A. */
  trackColor?: string;
  label?: string;
}

const STROKE = 2;

export function Spinner({
  size = 20,
  animation = 'sweep',
  color = '#FFFFFF',
  trackColor = '#2A2A2A',
  label = 'Loading',
  className,
  style,
  ...props
}: SpinnerProps) {
  const r = (size - STROKE) / 2;
  const c = 2 * Math.PI * r;
  const mid = size / 2;
  return (
    <svg
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={[animation === 'whip' ? 'spinner-arc-whip' : 'spinner-arc-sweep', 'shrink-0', className].filter(Boolean).join(' ')}
      style={{ display: 'block', ...style }}
      {...props}
    >
      <circle cx={mid} cy={mid} r={r} stroke={trackColor} strokeWidth={STROKE} />
      {/* a quarter of the circle, starting at 6 o'clock */}
      <circle
        cx={mid}
        cy={mid}
        r={r}
        stroke={color}
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeDasharray={`${c / 4} ${c}`}
        transform={`rotate(90 ${mid} ${mid})`}
      />
    </svg>
  );
}
