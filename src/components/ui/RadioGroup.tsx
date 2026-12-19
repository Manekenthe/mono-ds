import * as React from 'react';
import { RadioGroupContext } from './radio-group-context';

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared name of the inputs. Generated when omitted. */
  name?: string;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  { value, defaultValue, onValueChange, name, disabled = false, orientation = 'vertical', style, children, ...props },
  ref,
) {
  const generatedName = React.useId();
  const [internal, setInternal] = React.useState<string | undefined>(defaultValue);
  const current = value !== undefined ? value : internal;

  const handleChange = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <RadioGroupContext.Provider value={{ name: name ?? generatedName, value: current, disabled, onValueChange: handleChange }}>
      <div
        ref={ref}
        role="radiogroup"
        aria-orientation={orientation}
        style={{
          display: 'flex',
          flexDirection: orientation === 'horizontal' ? 'row' : 'column',
          alignItems: 'flex-start',
          gap: 8,
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
});
