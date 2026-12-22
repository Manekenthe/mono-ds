import * as React from 'react';

type ToggleVariant = 'default' | 'outline';

interface GroupContext {
  type: 'single' | 'multiple';
  value: string[];
  toggle: (v: string) => void;
}
const GroupCtx = React.createContext<GroupContext | null>(null);

export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  variant?: ToggleVariant;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Square button for a single icon. */
  iconOnly?: boolean;
  /** Set by ToggleGroupItem. */
  value?: string;
}

// 1px stroke centered on the edge (does not change the size)
const stroke = (c: string) => `0 0 0 0.5px ${c}, inset 0 0 0 0.5px ${c}`;

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    variant = 'default',
    pressed,
    defaultPressed = false,
    onPressedChange,
    iconOnly = false,
    value,
    disabled,
    className,
    style,
    onClick,
    children,
    ...props
  },
  ref,
) {
  const group = React.useContext(GroupCtx);
  const [internal, setInternal] = React.useState(defaultPressed);
  const inGroup = group !== null && value !== undefined;
  const isOn = inGroup ? group!.value.includes(value!) : pressed !== undefined ? pressed : internal;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || disabled) return;
    if (inGroup) {
      group!.toggle(value!);
      return;
    }
    if (pressed === undefined) setInternal(!isOn);
    onPressedChange?.(!isOn);
  };

  const hasStroke = variant === 'outline' || disabled;
  const strokeColor = disabled ? '#222222' : '#2A2A2A';

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={isOn}
      data-state={isOn ? 'on' : 'off'}
      disabled={disabled}
      onClick={handleClick}
      className={[
        'font-mono inline-flex items-center justify-center whitespace-nowrap text-[14px] leading-5 font-normal',
        'transition-colors duration-150 outline-none',
        'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#0071FC]',
        disabled
          ? 'bg-[#141414] text-[#A0A0A0] cursor-not-allowed'
          : 'text-white cursor-pointer hover:bg-[#1A1A1A] data-[state=on]:bg-[#1A1A1A]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        gap: 8,
        borderRadius: 8,
        padding: iconOnly ? 8 : '8px 12px',
        boxShadow: hasStroke ? stroke(strokeColor) : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
});

export interface ToggleGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  type?: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}

const toArray = (v: string | string[] | undefined) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

export function ToggleGroup({
  type = 'single',
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: ToggleGroupProps) {
  const [internal, setInternal] = React.useState<string[]>(toArray(defaultValue));
  const current = value !== undefined ? toArray(value) : internal;

  const toggle = (v: string) => {
    let next: string[];
    if (type === 'single') next = current.includes(v) ? [] : [v];
    else next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v];
    if (value === undefined) setInternal(next);
    onValueChange?.(type === 'single' ? (next[0] ?? '') : next);
  };

  return (
    <GroupCtx.Provider value={{ type, value: current, toggle }}>
      <div role="group" className={['inline-flex', className].filter(Boolean).join(' ')} style={{ gap: 4 }} {...props}>
        {children}
      </div>
    </GroupCtx.Provider>
  );
}

export const ToggleGroupItem = Toggle;
