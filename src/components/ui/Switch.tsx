import * as React from 'react';
import { cn } from '../../lib/utils';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  description?: string;
  card?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

// 40x22 track, 18px thumb with 2px around it
const W = 40;
const H = 22;
const THUMB = 18;
const PAD = 2;

export function Switch({
  children,
  description,
  card = false,
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  onCheckedChange,
  className,
  style,
  ...props
}: SwitchProps) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const [hover, setHover] = React.useState(false);
  const isChecked = checked !== undefined ? !!checked : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (checked === undefined) setInternal(e.target.checked);
    onChange?.(e);
    onCheckedChange?.(e.target.checked);
  };

  const trackBg = disabled ? (isChecked ? '#A0A0A0' : '#141414') : isChecked ? '#FFFFFF' : '#1A1A1A';
  const thumbBg = disabled ? (isChecked ? '#141414' : '#222222') : '#121212';

  const track = (
    <span
      aria-hidden="true"
      className="relative block shrink-0 rounded-full peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0071FC]"
      style={{ width: W, height: H, background: trackBg, transition: 'background-color 150ms' }}
    >
      <span
        className="absolute rounded-full"
        style={{
          top: PAD,
          left: PAD,
          width: THUMB,
          height: THUMB,
          background: thumbBg,
          transform: `translateX(${isChecked ? W - THUMB - PAD * 2 : 0}px)`,
          transition: 'transform 150ms ease, background-color 150ms',
        }}
      />
    </span>
  );

  const hasText = !!children || !!description;
  const text = hasText ? (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 400, color: disabled ? '#A0A0A0' : '#FFFFFF' }}>{children}</span>
      {description && (
        <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: '#A0A0A0' }}>{description}</span>
      )}
    </span>
  ) : null;

  const cardStyle: React.CSSProperties = card
    ? {
        width: '100%',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        background: hover && !disabled ? '#1A1A1A' : '#121212',
        boxShadow: '0 0 0 0.5px #2A2A2A, inset 0 0 0 0.5px #2A2A2A',
        transition: 'background-color 150ms',
      }
    : {};

  return (
    <label
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        'font-mono',
        card && 'has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0071FC]',
        className,
      )}
      style={{
        display: card ? 'flex' : 'inline-flex',
        // text with a description starts at the top of the switch, a single line is centered on it
        alignItems: card || !description ? 'center' : 'flex-start',
        gap: card ? 16 : 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...cardStyle,
        ...style,
      }}
    >
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={isChecked}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />
      {card ? (
        <>
          {text}
          {track}
        </>
      ) : (
        <>
          {track}
          {text}
        </>
      )}
    </label>
  );
}
