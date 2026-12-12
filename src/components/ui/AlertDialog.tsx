import * as React from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { Button } from './Button';

const STROKE = '#2A2A2A';

function IconInfo() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10.625 13.75V8.75H8.125V10H9.375V13.75H7.5V15H12.5V13.75H10.625ZM10 5C9.81458 5 9.63332 5.05498 9.47915 5.158C9.32498 5.26101 9.20482 5.40743 9.13386 5.57873C9.06291 5.75004 9.04434 5.93854 9.08051 6.1204C9.11669 6.30225 9.20598 6.4693 9.33709 6.60041C9.4682 6.73152 9.63525 6.82081 9.8171 6.85699C9.99896 6.89316 10.1875 6.87459 10.3588 6.80364C10.5301 6.73268 10.6765 6.61252 10.7795 6.45835C10.8825 6.30418 10.9375 6.12292 10.9375 5.9375C10.9375 5.68886 10.8387 5.4504 10.6629 5.27459C10.4871 5.09877 10.2486 5 10 5Z" fill="currentColor" />
      <path d="M10 18.75C8.26942 18.75 6.57769 18.2368 5.13876 17.2754C3.69983 16.3139 2.57832 14.9473 1.91606 13.3485C1.25379 11.7496 1.08051 9.9903 1.41813 8.29296C1.75575 6.59563 2.58911 5.03653 3.81282 3.81282C5.03653 2.58911 6.59563 1.75575 8.29296 1.41813C9.9903 1.08051 11.7496 1.25379 13.3485 1.91606C14.9473 2.57832 16.3139 3.69983 17.2754 5.13876C18.2368 6.57769 18.75 8.26942 18.75 10C18.75 12.3206 17.8281 14.5462 16.1872 16.1872C14.5462 17.8281 12.3206 18.75 10 18.75ZM10 2.5C8.51664 2.5 7.0666 2.93987 5.83323 3.76398C4.59986 4.58809 3.63856 5.75943 3.07091 7.12988C2.50325 8.50032 2.35473 10.0083 2.64411 11.4632C2.9335 12.918 3.64781 14.2544 4.6967 15.3033C5.7456 16.3522 7.08197 17.0665 8.53683 17.3559C9.99168 17.6453 11.4997 17.4968 12.8701 16.9291C14.2406 16.3614 15.4119 15.4001 16.236 14.1668C17.0601 12.9334 17.5 11.4834 17.5 10C17.5 8.01088 16.7098 6.10323 15.3033 4.6967C13.8968 3.29018 11.9891 2.5 10 2.5Z" fill="currentColor" />
    </svg>
  );
}

function IconWarning() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 1.25C8.26942 1.25 6.57769 1.76318 5.13876 2.72464C3.69983 3.6861 2.57832 5.05267 1.91606 6.65152C1.25379 8.25037 1.08051 10.0097 1.41813 11.707C1.75575 13.4044 2.58911 14.9635 3.81282 16.1872C5.03653 17.4109 6.59563 18.2442 8.29296 18.5819C9.9903 18.9195 11.7496 18.7462 13.3485 18.0839C14.9473 17.4217 16.3139 16.3002 17.2754 14.8612C18.2368 13.4223 18.75 11.7306 18.75 10C18.75 7.67936 17.8281 5.45376 16.1872 3.81282C14.5462 2.17187 12.3206 1.25 10 1.25ZM10 17.5C8.51664 17.5 7.0666 17.0601 5.83323 16.236C4.59986 15.4119 3.63856 14.2406 3.07091 12.8701C2.50325 11.4997 2.35473 9.99168 2.64411 8.53682C2.9335 7.08197 3.64781 5.74559 4.6967 4.6967C5.7456 3.64781 7.08197 2.9335 8.53683 2.64411C9.99168 2.35472 11.4997 2.50325 12.8701 3.0709C14.2406 3.63856 15.4119 4.59985 16.236 5.83322C17.0601 7.06659 17.5 8.51664 17.5 10C17.5 11.9891 16.7098 13.8968 15.3033 15.3033C13.8968 16.7098 11.9891 17.5 10 17.5Z" fill="currentColor" />
      <path d="M9.375 5H10.625V11.875H9.375V5ZM10 13.75C9.81458 13.75 9.63332 13.805 9.47915 13.908C9.32498 14.011 9.20482 14.1574 9.13386 14.3287C9.06291 14.5 9.04434 14.6885 9.08051 14.8704C9.11669 15.0523 9.20598 15.2193 9.33709 15.3504C9.4682 15.4815 9.63525 15.5708 9.8171 15.607C9.99896 15.6432 10.1875 15.6246 10.3588 15.5536C10.5301 15.4827 10.6765 15.3625 10.7795 15.2083C10.8825 15.0542 10.9375 14.8729 10.9375 14.6875C10.9375 14.4389 10.8387 14.2004 10.6629 14.0246C10.4871 13.8488 10.2486 13.75 10 13.75Z" fill="currentColor" />
    </svg>
  );
}

const icons = {
  info: { Icon: IconInfo, color: '#FFFFFF' },
  warning: { Icon: IconWarning, color: '#EF4444' },
};

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

export const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(function AlertDialogContent({ style, onOpenAutoFocus, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay
        className="mono-dialog-overlay"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          // neutral 121212 at 40% with a 12px background blur
          background: 'rgba(18, 18, 18, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      />
      <AlertDialogPrimitive.Content
        ref={ref}
        className="font-mono mono-dialog-content"
        onOpenAutoFocus={(event) => {
          onOpenAutoFocus?.(event);
          if (event.defaultPrevented) return;
          // Radix focuses Cancel. With no Cancel (one button), focus the first button instead.
          const content = event.target as HTMLElement;
          if (!content.querySelector('[data-alert-dialog-cancel]')) {
            event.preventDefault();
            content.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
          }
        }}
        style={{
          position: 'fixed',
          inset: 0,
          margin: 'auto',
          height: 'fit-content',
          zIndex: 51,
          boxSizing: 'border-box',
          width: 'calc(100% - 32px)',
          maxWidth: 480,
          maxHeight: 'calc(100% - 32px)',
          overflowY: 'auto',
          // 1px inner offset so the size matches the design (stroke is centered, 0.5px each way)
          padding: 1,
          background: '#1A1A1A',
          borderRadius: 16,
          boxShadow: `0 0 0 0.5px ${STROKE}, inset 0 0 0 0.5px ${STROKE}`,
          ...style,
        }}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
});

export function AlertDialogHeader({ style, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 24, ...style }} {...props} />;
}

export interface AlertDialogTitleProps
  extends React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title> {
  icon?: 'info' | 'warning';
}

export const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  AlertDialogTitleProps
>(function AlertDialogTitle({ icon, children, style, ...props }, ref) {
  const i = icon ? icons[icon] : null;
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        margin: 0,
        fontSize: 18,
        lineHeight: '24px',
        fontWeight: 500,
        color: '#FFFFFF',
        ...style,
      }}
      {...props}
    >
      {i && (
        <span style={{ display: 'flex', flexShrink: 0, width: 20, height: 20, color: i.color }}>
          <i.Icon />
        </span>
      )}
      {children}
    </AlertDialogPrimitive.Title>
  );
});

export const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(function AlertDialogDescription({ style, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      style={{ margin: 0, fontSize: 14, lineHeight: '24px', fontWeight: 400, color: '#A0A0A0', ...style }}
      {...props}
    />
  );
});

export interface AlertDialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional content on the left, for example a checkbox. */
  start?: React.ReactNode;
}

export function AlertDialogFooter({ start, children, style, ...props }: AlertDialogFooterProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 8,
        padding: '16px 24px',
        borderTop: `1px solid ${STROKE}`,
        ...style,
      }}
      {...props}
    >
      {start}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8, marginLeft: 'auto' }}>
        {children}
      </div>
    </div>
  );
}

export const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(function AlertDialogCancel({ children, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Cancel ref={ref} asChild data-alert-dialog-cancel="" {...props}>
      <Button variant="outline">{children}</Button>
    </AlertDialogPrimitive.Cancel>
  );
});

export interface AlertDialogActionProps
  extends React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action> {
  destructive?: boolean;
}

export const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  AlertDialogActionProps
>(function AlertDialogAction({ destructive = false, children, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Action ref={ref} asChild {...props}>
      <Button variant={destructive ? 'destructive' : 'primary'}>{children}</Button>
    </AlertDialogPrimitive.Action>
  );
});
