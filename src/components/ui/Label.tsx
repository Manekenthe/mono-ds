import * as React from 'react';

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { style, children, ...props },
  ref,
) {
  return (
    <label
      ref={ref}
      className="font-mono"
      style={{ fontSize: '14px', lineHeight: '20px', color: '#FFFFFF', ...style }}
      {...props}
    >
      {children}
    </label>
  );
});
