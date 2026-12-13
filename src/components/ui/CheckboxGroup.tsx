import * as React from 'react';
import { Checkbox } from './Checkbox';
import { CheckboxGroupContext } from './checkbox-group-context';

export interface CheckboxGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Label of the parent checkbox. It selects all items and shows the indeterminate state. */
  parent?: React.ReactNode;
  disabled?: boolean;
}

const GAP = 12;
const INDENT = 16;

export function CheckboxGroup({
  value,
  defaultValue = [],
  onValueChange,
  parent,
  disabled = false,
  children,
  style,
  ...props
}: CheckboxGroupProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const current = value ?? internal;

  const update = (next: string[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const toggle = (itemValue: string, checked: boolean) => {
    const rest = current.filter((v) => v !== itemValue);
    update(checked ? [...rest, itemValue] : rest);
  };

  // items = direct children that have a value (used by the parent checkbox)
  const items = React.Children.toArray(children)
    .filter(React.isValidElement)
    .map((c) => c.props as { value?: string | number; disabled?: boolean })
    .filter((p) => p.value !== undefined)
    .map((p) => ({ value: String(p.value), disabled: !!p.disabled }));

  const allChecked = items.length > 0 && items.every((i) => current.includes(i.value));
  const someChecked = items.some((i) => current.includes(i.value));

  // Clicking the parent: if everything is checked, uncheck all; otherwise check all.
  // Disabled items keep their state.
  const toggleAll = () => {
    const locked = items.filter((i) => i.disabled).map((i) => i.value);
    const free = items.filter((i) => !i.disabled).map((i) => i.value);
    const keep = current.filter((v) => !free.includes(v));
    update(allChecked ? keep : [...keep, ...free]);
  };

  const list = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: GAP,
        paddingLeft: parent !== undefined ? INDENT : 0,
      }}
    >
      {children}
    </div>
  );

  return (
    <CheckboxGroupContext.Provider value={{ value: current, disabled, toggle }}>
      <div
        role="group"
        style={{ display: 'flex', flexDirection: 'column', gap: GAP, alignItems: 'flex-start', ...style }}
        {...props}
      >
        {parent !== undefined && (
          <Checkbox checked={allChecked} indeterminate={someChecked && !allChecked} onCheckedChange={toggleAll}>
            {parent}
          </Checkbox>
        )}
        {list}
      </div>
    </CheckboxGroupContext.Provider>
  );
}
