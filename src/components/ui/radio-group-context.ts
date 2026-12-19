import * as React from 'react';

export interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
  onValueChange: (value: string) => void;
}

export const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);
