import * as React from 'react';

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** width / height, for example 16 / 9. Default 16 / 9. */
  ratio?: number;
}

// Fills the width of its parent and sets the height from the ratio.
// With no children it is a plain 1A1A1A rectangle, radius 8.
export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(function AspectRatio(
  { ratio = 16 / 9, className, style, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: String(ratio),
        background: '#1A1A1A',
        borderRadius: 8,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
});
