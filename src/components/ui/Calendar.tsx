import * as React from 'react';
import { Button } from './Button';

export interface DateRange {
  from?: Date;
  to?: Date;
}

interface CalendarBaseProps {
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** 1 or 2 months side by side */
  numberOfMonths?: 1 | 2;
  /** Day names, Monday first */
  weekdays?: string[];
  className?: string;
  style?: React.CSSProperties;
}

export interface CalendarSingleProps extends CalendarBaseProps {
  mode?: 'single';
  selected?: Date;
  defaultSelected?: Date;
  onSelect?: (date: Date | undefined) => void;
}

export interface CalendarRangeProps extends CalendarBaseProps {
  mode: 'range';
  selected?: DateRange;
  defaultSelected?: DateRange;
  onSelect?: (range: DateRange | undefined) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

const STROKE = '#2A2A2A';
const CELL = 32;
const DEFAULT_WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// ---- date helpers (local time, no time of day) ----
const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a?: Date, b?: Date) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const daysIn = (d: Date) => new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
const mondayIndex = (d: Date) => (d.getDay() + 6) % 7;
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const monthTitle = (d: Date) => new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
const fullDate = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(d);

function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 8L10 3L10.7 3.7L6.4 8L10.7 12.3L10 13L5 8Z" fill="currentColor" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M11 8L6.00005 13L5.30005 12.3L9.60005 8L5.30005 3.7L6.00005 3L11 8Z" fill="currentColor" />
    </svg>
  );
}

interface DayCellProps {
  date: Date;
  weekend: boolean;
  selected: boolean;
  inRange: boolean;
  radius: string;
  tabIndex: number;
  onPick: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

function DayCell({ date, weekend, selected, inRange, radius, tabIndex, onPick, onKeyDown }: DayCellProps) {
  const [hover, setHover] = React.useState(false);
  const background = selected ? '#FFFFFF' : inRange || hover ? '#2A2A2A' : 'transparent';
  const color = selected ? '#121212' : weekend && !hover ? '#A0A0A0' : '#FFFFFF';
  return (
    <button
      type="button"
      data-date={key(date)}
      tabIndex={tabIndex}
      aria-label={fullDate(date)}
      aria-pressed={selected || inRange}
      onClick={onPick}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="font-mono mono-calendar-day"
      style={{
        width: CELL,
        height: CELL,
        padding: 0,
        border: 'none',
        borderRadius: radius,
        background,
        color,
        fontSize: 14,
        lineHeight: '20px',
        fontWeight: 400,
        cursor: 'pointer',
      }}
    >
      {date.getDate()}
    </button>
  );
}

export function Calendar(props: CalendarProps) {
  const {
    mode = 'single',
    month: monthProp,
    defaultMonth,
    onMonthChange,
    numberOfMonths = 1,
    weekdays = DEFAULT_WEEKDAYS,
    className,
    style,
  } = props;

  // ---- selection (controlled or not) ----
  const [internalSel, setInternalSel] = React.useState<Date | DateRange | undefined>(props.defaultSelected);
  const selected = props.selected !== undefined || 'selected' in props ? props.selected : internalSel;
  const setSelected = (next: Date | DateRange | undefined) => {
    if (!('selected' in props && props.selected !== undefined)) setInternalSel(next);
    (props.onSelect as ((v: Date | DateRange | undefined) => void) | undefined)?.(next);
  };

  // ---- visible month ----
  const firstSelected = mode === 'range' ? (selected as DateRange | undefined)?.from : (selected as Date | undefined);
  const [internalMonth, setInternalMonth] = React.useState<Date>(
    startOfMonth(monthProp ?? defaultMonth ?? firstSelected ?? new Date()),
  );
  const month = monthProp ? startOfMonth(monthProp) : internalMonth;
  const setMonth = (m: Date) => {
    if (!monthProp) setInternalMonth(m);
    onMonthChange?.(m);
  };

  const months = Array.from({ length: numberOfMonths }, (_, i) => addMonths(month, i));
  const lastMonth = months[months.length - 1];

  // ---- focus management (roving tabindex) ----
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [focusDate, setFocusDate] = React.useState<Date | null>(null);
  const moveFocus = React.useRef(false);

  const visible = (d: Date) => d >= month && d < addMonths(month, numberOfMonths);
  const tabDate = (() => {
    if (focusDate && visible(focusDate)) return focusDate;
    if (firstSelected && visible(firstSelected)) return firstSelected;
    return month;
  })();

  React.useEffect(() => {
    if (!moveFocus.current || !focusDate) return;
    moveFocus.current = false;
    rootRef.current?.querySelector<HTMLElement>(`[data-date="${key(focusDate)}"]`)?.focus();
  });

  const goTo = (d: Date) => {
    moveFocus.current = true;
    setFocusDate(d);
    if (d < month) setMonth(startOfMonth(d));
    else if (d >= addMonths(month, numberOfMonths)) setMonth(addMonths(startOfMonth(d), -(numberOfMonths - 1)));
  };

  const onKeyDown = (date: Date) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next: Date | null = null;
    if (e.key in steps) next = addDays(date, steps[e.key]);
    else if (e.key === 'Home') next = addDays(date, -mondayIndex(date));
    else if (e.key === 'End') next = addDays(date, 6 - mondayIndex(date));
    else if (e.key === 'PageUp' || e.key === 'PageDown') {
      const t = addMonths(date, e.key === 'PageUp' ? -1 : 1);
      next = new Date(t.getFullYear(), t.getMonth(), Math.min(date.getDate(), daysIn(t)));
    }
    if (next) {
      e.preventDefault();
      goTo(next);
    }
  };

  // ---- picking ----
  const pick = (date: Date) => {
    setFocusDate(date);
    if (mode === 'range') {
      const r = (selected as DateRange | undefined) ?? {};
      if (!r.from || r.to) setSelected({ from: date });
      else if (date < r.from) setSelected({ from: date });
      else setSelected({ from: r.from, to: date });
    } else {
      setSelected(date);
    }
  };

  const cellState = (date: Date) => {
    if (mode === 'range') {
      const r = (selected as DateRange | undefined) ?? {};
      const isFrom = same(r.from, date);
      const isTo = same(r.to, date);
      const span = !!r.from && !!r.to && !same(r.from, r.to);
      const inRange = span && date > r.from! && date < r.to!;
      let radius = '8px';
      if (span && isFrom) radius = '8px 0 0 8px';
      else if (span && isTo) radius = '0 8px 8px 0';
      else if (inRange) radius = '0';
      return { selected: isFrom || isTo, inRange, radius };
    }
    return { selected: same(selected as Date | undefined, date), inRange: false, radius: '8px' };
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label="Calendar"
      className={`font-mono ${className ?? ''}`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        gap: 24,
        boxSizing: 'content-box',
        padding: 16,
        background: '#1A1A1A',
        borderRadius: 12,
        // 1px stroke centered on the edge, does not change the size
        boxShadow: `0 0 0 0.5px ${STROKE}, inset 0 0 0 0.5px ${STROKE}`,
        ...style,
      }}
    >
      <Button
        variant="outline"
        iconOnly={<IconChevronLeft />}
        aria-label="Previous month"
        onClick={() => setMonth(addMonths(month, -1))}
        style={{ position: 'absolute', top: 16, left: 16, zIndex: 1 }}
      />
      <Button
        variant="outline"
        iconOnly={<IconChevronRight />}
        aria-label="Next month"
        onClick={() => setMonth(addMonths(month, 1))}
        style={{ position: 'absolute', top: 16, right: 16, zIndex: 1 }}
      />

      {months.map((m) => {
        const offset = mondayIndex(m);
        const total = daysIn(m);
        const cells: (Date | null)[] = [
          ...Array.from({ length: offset }, () => null),
          ...Array.from({ length: total }, (_, i) => new Date(m.getFullYear(), m.getMonth(), i + 1)),
        ];
        while (cells.length % 7) cells.push(null);
        const titleId = `cal-${key(m)}`;
        return (
          <div key={key(m)} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: CELL * 7 }}>
            <div
              id={titleId}
              aria-live="polite"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: CELL,
                fontSize: 14,
                lineHeight: '20px',
                fontWeight: 400,
                color: '#FFFFFF',
              }}
            >
              {monthTitle(m)}
            </div>
            <div role="grid" aria-labelledby={titleId}>
              <div role="row" style={{ display: 'grid', gridTemplateColumns: `repeat(7, ${CELL}px)` }}>
                {weekdays.map((w, i) => (
                  <div
                    key={i}
                    role="columnheader"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: CELL,
                      fontSize: 12,
                      lineHeight: '16px',
                      fontWeight: 500,
                      color: '#A0A0A0',
                    }}
                  >
                    {w}
                  </div>
                ))}
              </div>
              {Array.from({ length: cells.length / 7 }, (_, r) => (
                <div key={r} role="row" style={{ display: 'grid', gridTemplateColumns: `repeat(7, ${CELL}px)` }}>
                  {cells.slice(r * 7, r * 7 + 7).map((d, c) =>
                    d ? (
                      <div key={c} role="gridcell">
                        <DayCell
                          date={d}
                          weekend={c >= 5}
                          {...cellState(d)}
                          tabIndex={same(d, tabDate) ? 0 : -1}
                          onPick={() => pick(d)}
                          onKeyDown={onKeyDown(d)}
                        />
                      </div>
                    ) : (
                      <div key={c} role="gridcell" style={{ width: CELL, height: CELL }} />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
