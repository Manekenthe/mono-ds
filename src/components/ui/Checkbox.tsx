import * as React from 'react';
import { cn } from '../../lib/utils';
import { CheckboxGroupContext } from './checkbox-group-context';

function IconCheck() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M6.5 12L2 7.5L2.707 6.793L6.5 10.5855L13.293 3.793L14 4.5L6.5 12Z" />
    </svg>
  );
}

function IconMinus() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M2.5 7.5V8.5H13.5V7.5H2.5Z" />
    </svg>
  );
}

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  description?: string;
  circle?: boolean;
  card?: boolean;
  muted?: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const STROKE = '#2A2A2A';
const STROKE_DISABLED = '#222222';
const FILL_DISABLED = '#141414';

export function Checkbox({
  children,
  description,
  circle = false,
  card = false,
  muted = false,
  indeterminate = false,
  value,
  checked,
  defaultChecked = false,
  disabled: disabledProp,
  onChange,
  onCheckedChange,
  className,
  style,
  ...props
}: CheckboxProps) {
  const group = React.useContext(CheckboxGroupContext);
  const itemValue = value !== undefined ? String(value) : undefined;
  const fromGroup = !!group && itemValue !== undefined;
  const disabled = !!disabledProp || !!group?.disabled;
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const [hover, setHover] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isControlled = fromGroup || checked !== undefined;
  const isChecked = fromGroup ? group!.value.includes(itemValue!) : checked !== undefined ? !!checked : internal;
  const isMixed = indeterminate;
  // Inside a group a row is 16px tall (gap 12 between rows), standalone it is 20px.
  const compact = !!group && !card && !description;

  React.useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = isMixed;
  }, [isMixed]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (fromGroup) group!.toggle(itemValue!, e.target.checked);
    else if (!isControlled) setInternal(e.target.checked);
    onCheckedChange?.(e.target.checked);
    onChange?.(e);
  };

  // 16x16 box. The 1px stroke sits centered on the edge (0.5px outside, 0.5px inside).
  const box: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: 16,
    height: 16,
    marginTop: compact ? 0 : 2,
    borderRadius: circle ? 9999 : 4,
    background:
      isChecked && !isMixed
        ? disabled ? '#A0A0A0' : '#DFDFDF'
        : disabled ? FILL_DISABLED : '#1A1A1A',
    color: isMixed ? (disabled ? '#A0A0A0' : '#FFFFFF') : '#1A1A1A',
    boxShadow:
      isChecked && !isMixed
        ? undefined
        : (() => {
            const c = disabled ? STROKE_DISABLED : STROKE;
            return `0 0 0 0.5px ${c}, inset 0 0 0 0.5px ${c}`;
          })(),
    transition: 'background-color 150ms',
  };

  const cardStyle: React.CSSProperties = card
    ? {
        width: '100%',
        padding: 16,
        borderRadius: 12,
        background: hover || isChecked ? '#1A1A1A' : '#121212',
        // 1px stroke centered on the edge
        boxShadow: (() => {
          const c = isChecked ? '#A0A0A0' : STROKE;
          return `0 0 0 0.5px ${c}, inset 0 0 0 0.5px ${c}`;
        })(),
        transition: 'background-color 150ms, box-shadow 150ms',
      }
    : {};

  return (
    <label
      className={cn(
        'font-mono',
        card && 'has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0071FC]',
        className
      )}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: card ? 'flex' : 'inline-flex',
        alignItems: 'flex-start',
        gap: 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        // checkbox without text keeps the 20px row height, so it centers against a label
        minHeight: !compact && !card && !children && !description ? 20 : undefined,
        ...cardStyle,
        ...style,
      }}
    >
      <input
        ref={inputRef}
        type="checkbox"
        className="peer sr-only"
        value={value}
        checked={isChecked}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          !card &&
            'peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0071FC]'
        )}
        style={box}
      >
        {isMixed ? <IconMinus /> : isChecked && <IconCheck />}
      </span>
      {(children || description) && (
        <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span
            style={{
              fontSize: 14,
              lineHeight: compact ? '16px' : '20px',
              fontWeight: 400,
              color: disabled || muted ? '#A0A0A0' : '#FFFFFF',
            }}
          >
            {children}
          </span>
          {description && (
            <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 500, color: '#A0A0A0' }}>{description}</span>
          )}
        </span>
      )}
    </label>
  );
}
