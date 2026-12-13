import * as React from 'react';
import * as Popover from '@radix-ui/react-popover';
import { Button } from './Button';
import { Calendar } from './Calendar';

export interface DatePickerProps {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  defaultMonth?: Date;
}

const format = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(d);

export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Pick a date',
  disabled,
  defaultMonth,
}: DatePickerProps) {
  const [internal, setInternal] = React.useState<Date | undefined>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const date = value !== undefined ? value : internal;

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button variant="outline" disabled={disabled}>
          {date ? format(date) : placeholder}
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="bottom"
          align="center"
          sideOffset={8}
          className="mono-popover-content"
          style={{ zIndex: 50, outline: 'none' }}
          onOpenAutoFocus={(e) => {
            // focus the day that is in the tab order instead of the first button
            e.preventDefault();
            (e.currentTarget as HTMLElement).querySelector<HTMLElement>('button[data-date][tabindex="0"]')?.focus();
          }}
        >
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date ?? defaultMonth}
            onSelect={(d) => {
              if (value === undefined) setInternal(d);
              onValueChange?.(d);
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
