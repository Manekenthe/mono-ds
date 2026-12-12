import * as React from 'react';

export type ButtonVariant =
  | 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
  | 'info' | 'success' | 'warning' | 'destructive' | 'disabled';

export type ButtonSize = 'sm' | 'default' | 'lg';

const variantStyles: Record<ButtonVariant, { bg: string; bgHover: string; color: string; border?: string }> = {
  primary:     { bg: '#FFFFFF', bgHover: '#DFDFDF', color: '#121212' },
  secondary:   { bg: '#2A2A2A', bgHover: '#252525', color: '#FFFFFF' },
  outline:     { bg: 'transparent', bgHover: '#2A2A2A', color: '#FFFFFF', border: '#2A2A2A' },
  ghost:       { bg: 'transparent', bgHover: '#2A2A2A', color: '#FFFFFF' },
  link:        { bg: 'transparent', bgHover: 'transparent', color: '#FFFFFF' },
  info:        { bg: '#0071FC', bgHover: '#0062DC', color: '#FFFFFF' },
  success:     { bg: '#22C55E', bgHover: '#1DB052', color: '#FFFFFF' },
  warning:     { bg: '#E36209', bgHover: '#C65608', color: '#FFFFFF' },
  destructive: { bg: '#EF4444', bgHover: '#D03B3B', color: '#FFFFFF' },
  disabled:    { bg: '#A0A0A0', bgHover: '#A0A0A0', color: '#121212' },
};

const sizeStyles: Record<ButtonSize, { padX: string; padY: string; fontSize: string; lineHeight: string }> = {
  sm:      { padX: '12px', padY: '8px',  fontSize: '12px', lineHeight: '16px' },
  default: { padX: '16px', padY: '8px',  fontSize: '14px', lineHeight: '20px' },
  lg:      { padX: '20px', padY: '10px', fontSize: '16px', lineHeight: '24px' },
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  iconOnly?: React.ReactNode;
  underlineOnHover?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  variant = 'primary',
  size = 'default',
  leadingIcon,
  trailingIcon,
  iconOnly,
  underlineOnHover,
  disabled,
  style,
  children,
  ...props
}, ref) {
  const v = variantStyles[disabled ? 'disabled' : variant];
  const s = sizeStyles[size];
  const [hover, setHover] = React.useState(false);

  const isIconOnly = !!iconOnly;

  return (
    <button
      ref={ref}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="font-mono font-medium"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: (leadingIcon || trailingIcon) ? '8px' : '0',
        background: hover && !disabled ? v.bgHover : v.bg,
        color: v.color,
        border: 'none',
        // 1px stroke centered on the edge (0.5px outside + 0.5px inside), does not change the size
        boxShadow: v.border ? `0 0 0 0.5px ${v.border}, inset 0 0 0 0.5px ${v.border}` : undefined,
        borderRadius: '8px',
        padding: isIconOnly ? '8px' : `${s.padY} ${s.padX}`,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        cursor: disabled ? 'not-allowed' : 'pointer',
        textDecoration: variant === 'link' && hover && underlineOnHover !== false ? 'underline' : 'none',
        textUnderlineOffset: '4px',
        ...style,
      }}
      {...props}
    >
      {isIconOnly ? iconOnly : (
        <>
          {leadingIcon}
          {children}
          {trailingIcon}
        </>
      )}
    </button>
  );
});
