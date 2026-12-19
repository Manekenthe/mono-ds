import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Current value, between 0 and max */
  value?: number;
  max?: number;
  /** Text above the bar, on the left */
  label?: React.ReactNode;
  /** Text above the bar, on the right */
  valueLabel?: React.ReactNode;
  variant?: 'default' | 'segmented';
}

const SEGMENT_PITCH = 5; // 1px line + 4px gap
const DEFAULT_SEGMENTS = 53; // fits the 260px wide design

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { value = 0, max = 100, label, valueLabel, variant = 'default', className, 'aria-label': ariaLabel, ...props },
  ref,
) {
  const labelId = React.useId();
  const barRef = React.useRef<HTMLDivElement>(null);
  const [segments, setSegments] = React.useState(DEFAULT_SEGMENTS);

  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  // Segmented: as many 1px lines as fit with a 4px gap; the rest of the width is spread between them
  React.useEffect(() => {
    if (variant !== 'segmented') return;
    const el = barRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setSegments(Math.max(1, Math.round((w + 4) / SEGMENT_PITCH)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [variant]);

  const active = Math.round((percent / 100) * segments);

  return (
    <div
      ref={ref}
      className={cn('flex w-full flex-col gap-[8px] font-mono text-[14px] leading-[20px] text-white', className)}
      {...props}
    >
      {(label || valueLabel) && (
        <div className="flex items-center justify-between gap-[16px]">
          <span id={labelId}>{label}</span>
          {valueLabel ? <span>{valueLabel}</span> : null}
        </div>
      )}
      <div
        ref={barRef}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(max, Math.max(0, value))}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : ariaLabel}
        className={variant === 'segmented' ? 'flex h-[16px] items-stretch justify-between' : 'h-[6px] overflow-hidden rounded-full bg-[#1A1A1A]'}
      >
        {variant === 'segmented'
          ? Array.from({ length: segments }, (_, i) => (
              <span key={i} aria-hidden="true" className="block w-[1px]" style={{ background: i < active ? '#FFFFFF' : '#1A1A1A' }} />
            ))
          : <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />}
      </div>
    </div>
  );
});
