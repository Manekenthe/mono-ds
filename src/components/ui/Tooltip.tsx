import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

/** Wrap the app (or a section) once to share the open delay between tooltips. */
export const TooltipProvider = TooltipPrimitive.Provider;

/** Each Tooltip brings its own provider, so it also works on its own. */
export function Tooltip({ delayDuration = 200, ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root {...props} />
    </TooltipPrimitive.Provider>
  );
}

export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ sideOffset = 8, side = 'top', className, style, children, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      side={side}
      sideOffset={sideOffset}
      className={['mono-tooltip font-mono', className].filter(Boolean).join(' ')}
      style={{
        zIndex: 100,
        background: '#121212',
        color: '#FFFFFF',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 14,
        lineHeight: '20px',
        fontWeight: 400,
        maxWidth: 320,
        // 1px stroke centered on the edge (does not change the size)
        boxShadow: '0 0 0 0.5px #2A2A2A, inset 0 0 0 0.5px #2A2A2A',
        ...style,
      }}
      {...props}
    >
      {children}
      {/* pointer 14x6: the fill covers the box stroke at its base, only the two slanted edges are stroked */}
      <TooltipPrimitive.Arrow asChild>
        <svg width="14" height="6" viewBox="0 0 14 6" fill="none" style={{ overflow: 'visible', display: 'block' }} aria-hidden="true">
          <path d="M0 -1H14V0L8.8 4.6Q7 6.2 5.2 4.6L0 0Z" fill="#121212" />
          <path d="M0 0L5.2 4.6Q7 6.2 8.8 4.6L14 0" stroke="#2A2A2A" strokeWidth="1" />
        </svg>
      </TooltipPrimitive.Arrow>
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = 'TooltipContent';
