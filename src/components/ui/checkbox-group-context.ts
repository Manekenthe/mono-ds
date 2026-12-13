import * as React from 'react';

export interface CheckboxGroupContextValue {
  value: string[];
  disabled: boolean;
  toggle: (itemValue: string, checked: boolean) => void;
}

export const CheckboxGroupContext = React.createContext<CheckboxGroupContextValue | null>(null);
