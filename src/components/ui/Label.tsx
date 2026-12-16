import * as React from 'react';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** Shows a red asterisk after the text. Visual only, set `required` on the field itself too. */
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { required, style, children, ...props },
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
      {required ? <span aria-hidden="true" style={{ color: '#EF4444' }}>*</span> : null}
    </label>
  );
});
