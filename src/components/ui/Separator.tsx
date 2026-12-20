import * as React from 'react';
import { cn } from '../../lib/utils';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Purely visual line. Set to false when it separates meaningful content groups. */
  decorative?: boolean;
}

// 1px line, 2A2A2A. Horizontal fills the width, vertical fills the height of its parent.
export function Separator({
  orientation = 'horizontal',
  decorative = true,
  className,
  style,
  ...props
}: SeparatorProps) {
  const a11y = decorative
    ? { role: 'none' as const }
    : { role: 'separator' as const, 'aria-orientation': orientation };
  return (
    <div
      data-orientation={orientation}
      {...a11y}
      className={cn('shrink-0', className)}
      style={{
        background: '#2A2A2A',
        ...(orientation === 'horizontal'
          ? { height: 1, width: '100%' }
          : { width: 1, alignSelf: 'stretch', minHeight: 1 }),
        ...style,
      }}
      {...props}
    />
  );
}
