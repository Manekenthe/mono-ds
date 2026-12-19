import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '../../lib/utils';

export interface SliderMark {
  value: number;
  label: React.ReactNode;
}

export interface SliderProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>, 'value' | 'defaultValue' | 'onValueChange' | 'children'> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  /** Text above the slider, on the left */
  label?: React.ReactNode;
  /** Shows the current value above the slider, on the right */
  showValue?: boolean;
  /** Shows the value under each handle */
  handleLabels?: boolean;
  /** Fixed labels under the track, placed by value */
  marks?: SliderMark[];
  formatValue?: (value: number) => React.ReactNode;
}

const HANDLE = 16;

// Labels sit under the handle center, which runs from 8px to width - 8px (the handle stays inside the track).
// A label at the very start or end lines up with the track edge instead of hanging over it.
function pointStyle(fraction: number): React.CSSProperties {
  if (fraction <= 0) return { position: 'absolute', left: 0, whiteSpace: 'nowrap' };
  if (fraction >= 1) return { position: 'absolute', right: 0, whiteSpace: 'nowrap' };
  return {
    position: 'absolute',
    left: `calc(${HANDLE / 2}px + ${fraction} * (100% - ${HANDLE}px))`,
    transform: 'translateX(-50%)',
    whiteSpace: 'nowrap',
  };
}

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    value,
    defaultValue,
    onValueChange,
    label,
    showValue = false,
    handleLabels = false,
    marks,
    formatValue = (v) => v,
    min = 0,
    max = 100,
    orientation = 'horizontal',
    disabled = false,
    className,
    style,
    'aria-label': ariaLabel,
    ...props
  },
  ref,
) {
  const [internal, setInternal] = React.useState<number[]>(defaultValue ?? [min]);
  const values = value ?? internal;
  const isVertical = orientation === 'vertical';

  const handleChange = (next: number[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const fraction = (v: number) => (max > min ? Math.min(1, Math.max(0, (v - min) / (max - min))) : 0);

  const baseLabel = ariaLabel ?? (typeof label === 'string' ? label : undefined);
  const thumbLabel = (i: number) => {
    if (!baseLabel) return undefined;
    if (values.length === 1) return baseLabel;
    if (values.length === 2) return `${baseLabel} ${i === 0 ? 'minimum' : 'maximum'}`;
    return `${baseLabel} ${i + 1}`;
  };

  const root = (
    <SliderPrimitive.Root
      value={values}
      onValueChange={handleChange}
      min={min}
      max={max}
      orientation={orientation}
      disabled={disabled}
      className={cn(
        'relative flex touch-none select-none items-center',
        // the handle is 16px but the layout height is the 6px track, so text keeps 8px from the track
        isVertical ? 'h-full w-[16px] flex-col mx-[-5px]' : 'h-[16px] w-full my-[-5px]',
        disabled && 'cursor-not-allowed',
      )}
      {...props}
    >
      <SliderPrimitive.Track
        className={cn(
          'relative grow overflow-hidden rounded-full',
          isVertical ? 'h-full w-[6px]' : 'h-[6px] w-full',
        )}
        style={{ background: disabled ? '#141414' : '#1A1A1A' }}
      >
        <SliderPrimitive.Range
          className={cn('absolute rounded-full', isVertical ? 'w-full' : 'h-full')}
          style={{ background: disabled ? '#141414' : '#FFFFFF' }}
        />
      </SliderPrimitive.Track>
      {values.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={thumbLabel(i)}
          className="block rounded-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#0071FC]"
          style={{
            width: HANDLE,
            height: HANDLE,
            cursor: disabled ? 'not-allowed' : 'pointer',
            background: disabled ? '#141414' : '#FFFFFF',
            // 1px stroke centered on the edge
            boxShadow: (() => {
              const c = disabled ? '#222222' : '#2A2A2A';
              return `0 0 0 0.5px ${c}, inset 0 0 0 0.5px ${c}`;
            })(),
          }}
        />
      ))}
    </SliderPrimitive.Root>
  );

  if (isVertical) {
    return (
      <div ref={ref} className={cn('inline-flex h-full', className)} style={style}>
        {root}
      </div>
    );
  }

  const formatted = values.map((v) => formatValue(v));
  const hasHeader = !!label || showValue;
  const bottom: { key: string; at: number; content: React.ReactNode }[] = marks
    ? marks.map((m, i) => ({ key: `m${i}`, at: fraction(m.value), content: m.label }))
    : handleLabels
      ? values.map((v, i) => ({ key: `h${i}`, at: fraction(v), content: formatValue(v) }))
      : [];

  return (
    <div
      ref={ref}
      className={cn('flex w-full flex-col gap-[8px] font-mono text-[14px] leading-[20px]', className)}
      style={style}
    >
      {hasHeader && (
        <div className="flex items-center justify-between gap-[16px]" style={{ color: disabled ? '#A0A0A0' : '#FFFFFF' }}>
          <span>{label}</span>
          {showValue ? (
            <span>
              {formatted.map((f, i) => (
                <React.Fragment key={i}>
                  {i > 0 ? ' - ' : null}
                  {f}
                </React.Fragment>
              ))}
            </span>
          ) : null}
        </div>
      )}
      {root}
      {bottom.length > 0 && (
        <div aria-hidden="true" className="relative h-[20px]" style={{ color: '#A0A0A0' }}>
          {bottom.map((b) => (
            <span key={b.key} style={pointStyle(b.at)}>
              {b.content}
            </span>
          ))}
        </div>
      )}
    </div>
  );
});
