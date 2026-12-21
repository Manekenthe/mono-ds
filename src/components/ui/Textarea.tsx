import * as React from 'react';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, rows = 4, ...props },
  ref,
) {
  const classes = ['mono-textarea', 'font-mono', className].filter(Boolean).join(' ');
  return <textarea ref={ref} rows={rows} className={classes} {...props} />;
});
