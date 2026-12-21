import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils';

type Variant = 'default' | 'underline';
const VariantContext = React.createContext<Variant>('default');

export interface TabsProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {
  variant?: Variant;
}

export const Tabs = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ variant = 'default', orientation = 'horizontal', className, ...props }, ref) => (
    <VariantContext.Provider value={variant}>
      <TabsPrimitive.Root
        ref={ref}
        orientation={orientation}
        className={cn(
          'flex font-mono',
          // horizontal: list, then content 12px below. vertical: list, then content 16px to the right
          orientation === 'vertical' ? 'flex-row items-center gap-4' : 'flex-col gap-3',
          className,
        )}
        {...props}
      />
    </VariantContext.Provider>
  ),
);
Tabs.displayName = 'Tabs';

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(VariantContext);
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        'flex gap-1 w-fit shrink-0',
        'data-[orientation=vertical]:flex-col',
        variant === 'default' && 'rounded-[12px] bg-[#1A1A1A] p-1',
        variant === 'underline' &&
          'data-[orientation=horizontal]:border-b data-[orientation=horizontal]:border-[#2A2A2A] data-[orientation=vertical]:border-l data-[orientation=vertical]:border-[#2A2A2A]',
        className,
      )}
      {...props}
    />
  );
});
TabsList.displayName = 'TabsList';

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const variant = React.useContext(VariantContext);
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        'relative inline-flex items-center whitespace-nowrap px-3 py-[6px] text-[14px] leading-5 font-normal',
        'text-[#A0A0A0] transition-colors duration-150 hover:text-white data-[state=active]:text-white',
        // focus ring only for keyboard focus, not after a mouse click
        'outline-none [&:focus-visible:not([data-pointer])]:outline [&:focus-visible:not([data-pointer])]:outline-1 [&:focus-visible:not([data-pointer])]:outline-offset-2 [&:focus-visible:not([data-pointer])]:outline-[#0071FC]',
        'data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start',
        variant === 'default' && 'rounded-[8px] data-[state=active]:bg-[#121212]',
        variant === 'underline' &&
          'rounded-none after:absolute after:bg-white after:opacity-0 data-[state=active]:after:opacity-100 ' +
            'data-[orientation=horizontal]:after:inset-x-0 data-[orientation=horizontal]:after:bottom-[-1px] data-[orientation=horizontal]:after:h-[2px] ' +
            'data-[orientation=vertical]:after:inset-y-0 data-[orientation=vertical]:after:left-[-1px] data-[orientation=vertical]:after:w-[2px]',
        className,
      )}
      {...props}
      onPointerDown={(e) => {
        e.currentTarget.setAttribute('data-pointer', '');
        props.onPointerDown?.(e);
      }}
      onKeyDown={(e) => {
        e.currentTarget.removeAttribute('data-pointer');
        props.onKeyDown?.(e);
      }}
      onBlur={(e) => {
        e.currentTarget.removeAttribute('data-pointer');
        props.onBlur?.(e);
      }}
    />
  );
});
TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn('text-[12px] leading-4 font-normal text-[#A0A0A0] outline-none', className)}
    {...props}
  />
));
TabsContent.displayName = 'TabsContent';
