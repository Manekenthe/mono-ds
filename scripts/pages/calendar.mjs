export default {
  name: 'Calendar',
  short: 'Date selection grid for days and ranges.',
  lead: 'Lets the user browse months and select a day or a range of days.',
  previewFile: 'CalendarPreview',
  usageImport: `import { Calendar } from "@/components/ui/calendar"
import { DatePicker } from "@/components/ui/date-picker"`,
  usageCode: `<Calendar mode="single" onSelect={(date) => console.log(date)} />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'CalendarDefault', desc: '',
      code: `<Calendar />`,
    },
    {
      id: 'single-selection', title: 'Single Selection', preview: 'CalendarSingle',
      desc: 'Select one day. Pass defaultSelected for an initial value.',
      code: `<Calendar mode="single" defaultSelected={new Date(2026, 11, 16)} />`,
    },
    {
      id: 'range-selection', title: 'Range Selection', preview: 'CalendarRange',
      desc: 'Select a start and an end day. A third click starts a new range.',
      code: `<Calendar
  mode="range"
  defaultSelected={{ from: new Date(2026, 11, 9), to: new Date(2026, 11, 12) }}
/>`,
    },
    {
      id: 'date-picker', title: 'Date Picker', preview: 'CalendarDatePicker',
      desc: 'A button that opens the calendar below it. The calendar closes after a day is picked.',
      code: `<DatePicker onValueChange={(date) => console.log(date)} />`,
    },
    {
      id: 'two-months', title: 'Two Months', preview: 'CalendarTwoMonths', wide: true,
      desc: 'Show two months side by side. Useful for ranges.',
      code: `<Calendar
  mode="range"
  numberOfMonths={2}
  defaultSelected={{ from: new Date(2026, 11, 30), to: new Date(2027, 0, 3) }}
/>`,
    },
  ],
  anatomy: [
    ['Calendar', 'Card with 16px padding, radius 12, 24px between months'],
    ['Navigation', 'Outline icon buttons, 32x32, previous and next month'],
    ['Title', 'Month and year, centered above its month'],
    ['Day names', 'Monday first, 12px muted'],
    ['Day', '32x32 button, radius 8. Weekend days are muted'],
    ['Selected', 'White fill with dark text'],
    ['Range', 'White start and end, 2A2A2A days between'],
  ],
  props: [
    { name: 'Calendar', rows: [
      ['mode', '"single" | "range"', '"single"'],
      ['selected', 'Date | { from?: Date; to?: Date }', 'undefined'],
      ['defaultSelected', 'Date | { from?: Date; to?: Date }', 'undefined'],
      ['onSelect', '(value) => void', 'undefined'],
      ['month', 'Date', 'undefined'],
      ['defaultMonth', 'Date', 'selected or today'],
      ['onMonthChange', '(month: Date) => void', 'undefined'],
      ['numberOfMonths', '1 | 2', '1'],
      ['weekdays', 'string[]', '["Mo", ... "Su"]'],
    ] },
    { name: 'DatePicker', rows: [
      ['value', 'Date', 'undefined'],
      ['defaultValue', 'Date', 'undefined'],
      ['onValueChange', '(date: Date | undefined) => void', 'undefined'],
      ['placeholder', 'string', '"Pick a date"'],
      ['disabled', 'boolean', 'false'],
    ] },
  ],
};
