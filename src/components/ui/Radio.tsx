import * as React from 'react';
import { cn } from '../../lib/utils';
import { RadioGroupContext } from './radio-group-context';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value'> {
  value: string;
  description?: string;
  card?: boolean;
}

const STROKE = '#2A2A2A';
const STROKE_DISABLED = '#222222';

export function Radio({
  children,
  description,
  card = false,
  value,
  disabled: disabledProp,
  checked,
  onChange,
  className,
  style,
  ...props
}: RadioProps) {
  const group = React.useContext(RadioGroupContext);
  const disabled = !!disabledProp || !!group?.disabled;
  const isChecked = group ? group.value === value : !!checked;
  const [hover, setHover] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) group?.onValueChange(value);
    onChange?.(e);
  };

  // 16x16 circle. The 1px stroke sits centered on the edge (0.5px outside, 0.5px inside).
  const c = disabled ? STROKE_DISABLED : STROKE;
  const circle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    width: 16,
    height: 16,
    marginTop: 2,
    borderRadius: 9999,
    background: disabled ? '#141414' : '#1A1A1A',
    boxShadow: `0 0 0 0.5px ${c}, inset 0 0 0 0.5px ${c}`,
  };

  const cardStyle: React.CSSProperties = card
    ? {
        alignSelf: 'stretch',
        padding: 16,
        borderRadius: 12,
        background: (hover && !disabled) || isChecked ? '#1A1A1A' : '#121212',
        boxShadow: (() => {
          const s = isChecked ? '#A0A0A0' : STROKE;
          return `0 0 0 0.5px ${s}, inset 0 0 0 0.5px ${s}`;
        })(),
        transition: 'background-color 150ms, box-shadow 150ms',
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
        alignItems: 'flex-start',
        gap: 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        // a radio without text keeps the 20px row height
        minHeight: !card && !children && !description ? 20 : undefined,
        ...cardStyle,
        ...style,
      }}
    >
      <input
        type="radio"
        className="peer sr-only"
        name={group?.name}
        value={value}
        checked={group ? isChecked : checked}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          !card &&
            'peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0071FC]',
        )}
        style={circle}
      >
        {isChecked && (
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: disabled ? '#A0A0A0' : '#FFFFFF' }} />
        )}
      </span>
      {(children || description) && (
        <span style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 400, color: disabled ? '#A0A0A0' : '#FFFFFF' }}>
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
