import * as React from 'react';
import { Calendar } from '../ui/Calendar';
import { DatePicker } from '../ui/DatePicker';

const DEC = new Date(2026, 11, 1);

// 1. Default
export function CalendarDefault() {
  return <Calendar defaultMonth={DEC} />;
}

// 2. Single selection
export function CalendarSingle() {
  return <Calendar mode="single" defaultMonth={DEC} defaultSelected={new Date(2026, 11, 16)} />;
}

// 3. Range selection
export function CalendarRange() {
  return (
    <Calendar
      mode="range"
      defaultMonth={DEC}
      defaultSelected={{ from: new Date(2026, 11, 9), to: new Date(2026, 11, 12) }}
    />
  );
}

// 4. Date picker
export function CalendarDatePicker() {
  return <DatePicker defaultMonth={DEC} />;
}

// 5. Two months
export function CalendarTwoMonths() {
  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      defaultMonth={DEC}
      defaultSelected={{ from: new Date(2026, 11, 30), to: new Date(2027, 0, 3) }}
    />
  );
}
