import * as React from 'react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Class applied to the outer field (width, flex, ...) */
  className?: string;
  style?: React.CSSProperties;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { leadingIcon, trailingIcon, className, style, type = 'text', disabled, multiple, onChange, ...props },
  ref,
) {
  const isFile = type === 'file';
  const [fileLabel, setFileLabel] = React.useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFile) {
      const files = e.target.files;
      setFileLabel(!files || files.length === 0 ? null : files.length === 1 ? files[0].name : `${files.length} files`);
    }
    onChange?.(e);
  };

  const classes = ['mono-input', 'font-mono', className].filter(Boolean).join(' ');

  return (
    <div className={classes} data-disabled={disabled ? '' : undefined} data-file={isFile ? '' : undefined} style={style}>
      {leadingIcon ? <span className="mono-input-icon" aria-hidden="true">{leadingIcon}</span> : null}
      {isFile ? (
        <>
          <input
            ref={ref}
            type="file"
            className="mono-input-file-native"
            disabled={disabled}
            multiple={multiple}
            onChange={handleChange}
            {...props}
          />
          <span className="mono-input-file-button">Choose file</span>
          <span className="mono-input-file-name">{fileLabel ?? (multiple ? 'No files chosen' : 'No file chosen')}</span>
        </>
      ) : (
        <input ref={ref} type={type} className="mono-input-control" disabled={disabled} onChange={onChange} {...props} />
      )}
      {trailingIcon ? <span className="mono-input-icon" aria-hidden="true">{trailingIcon}</span> : null}
    </div>
  );
});

export function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M14.5 13.793L10.724 10.017C11.6314 8.92765 12.0839 7.53042 11.9873 6.11595C11.8908 4.70148 11.2526 3.37869 10.2056 2.42275C9.15861 1.46682 7.78337 0.951334 6.36598 0.98354C4.94858 1.01575 3.59817 1.59316 2.59567 2.59567C1.59316 3.59817 1.01575 4.94858 0.98354 6.36598C0.951334 7.78337 1.46682 9.15861 2.42275 10.2056C3.37869 11.2526 4.70148 11.8908 6.11595 11.9873C7.53042 12.0839 8.92765 11.6314 10.017 10.724L13.793 14.5L14.5 13.793ZM2 6.5C2 5.60998 2.26392 4.73995 2.75838 3.99993C3.25285 3.25991 3.95565 2.68313 4.77792 2.34254C5.60019 2.00194 6.50499 1.91283 7.3779 2.08646C8.25082 2.2601 9.05264 2.68868 9.68198 3.31802C10.3113 3.94735 10.7399 4.74918 10.9135 5.62209C11.0872 6.495 10.998 7.3998 10.6575 8.22207C10.3169 9.04434 9.74008 9.74714 9.00006 10.2416C8.26004 10.7361 7.39001 11 6.5 11C5.30693 10.9987 4.16311 10.5241 3.31948 9.68052C2.47585 8.83689 2.00132 7.69306 2 6.5Z" fill="currentColor" />
    </svg>
  );
}

export function IconCalendar() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 2H11V1H10V2H6V1H5V2H3C2.45 2 2 2.45 2 3V13C2 13.55 2.45 14 3 14H13C13.55 14 14 13.55 14 13V3C14 2.45 13.55 2 13 2ZM13 13H3V6H13V13ZM13 5H3V3H5V4H6V3H10V4H11V3H13V5Z" fill="currentColor" />
    </svg>
  );
}
