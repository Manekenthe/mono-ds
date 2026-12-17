import * as React from 'react';
import { cn } from '../../lib/utils';

/* Icons: 16x16, follow the text color */
export function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M5 8L10 3L10.7 3.7L6.4 8L10.7 12.3L10 13L5 8Z" />
    </svg>
  );
}

export function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M11 8L5.99999 13L5.29999 12.3L9.59999 8L5.29999 3.7L5.99999 3L11 8Z" />
    </svg>
  );
}

export function IconPageFirst() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M7 8L12 3L12.7 3.7L8.4 8L12.7 12.3L12 13L7 8ZM4 2H5V14H4V2Z" />
    </svg>
  );
}

export function IconPageLast() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8.99999 8L3.99999 13L3.29999 12.3L7.59999 8L3.29999 3.7L3.99999 3L8.99999 8ZM11 2H12V14H11V2Z" />
    </svg>
  );
}

export function IconOverflow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4 9C4.55228 9 5 8.55228 5 8C5 7.44772 4.55228 7 4 7C3.44772 7 3 7.44772 3 8C3 8.55228 3.44772 9 4 9Z" />
      <path d="M8 9C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7C7.44772 7 7 7.44772 7 8C7 8.55228 7.44772 9 8 9Z" />
      <path d="M12 9C12.5523 9 13 8.55228 13 8C13 7.44772 12.5523 7 12 7C11.4477 7 11 7.44772 11 8C11 8.55228 11.4477 9 12 9Z" />
    </svg>
  );
}

/* Root */
export function Pagination({ className, ...props }: React.ComponentPropsWithoutRef<'nav'>) {
  return <nav role="navigation" aria-label="pagination" className={className} {...props} />;
}

/* List: 12px between groups. Neighbouring page buttons close up to 4px (see globals.css). */
export const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<'ul'>>(
  function PaginationContent({ className, style, ...props }, ref) {
    return (
      <ul
        ref={ref}
        className={cn('mono-pagination-content flex items-center gap-[12px] font-mono text-[14px] leading-[20px] text-white', className)}
        style={{ margin: 0, padding: 0, listStyle: 'none', ...style }}
        {...props}
      />
    );
  },
);

export function PaginationItem({ className, ...props }: React.ComponentPropsWithoutRef<'li'>) {
  return <li className={cn('inline-flex items-center', className)} {...props} />;
}

type ControlProps = {
  isActive?: boolean;
  href?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>;

/* Renders a link when href is given, otherwise a button */
const Control = React.forwardRef<HTMLElement, ControlProps & { kind: 'page' | 'arrow' }>(function Control(
  { kind, isActive, href, className, children, ...props },
  ref,
) {
  const classes = cn(
    'mono-pagination-control inline-flex items-center justify-center font-mono text-[14px] leading-[20px] text-white',
    'rounded-[8px] border-0 bg-transparent no-underline cursor-pointer transition-colors duration-150',
    'hover:bg-[#1A1A1A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0071FC]',
    kind === 'page' ? 'min-w-[32px] h-[32px] px-[8px]' : 'h-[32px] gap-[4px] px-[12px]',
    className,
  );
  const common = {
    className: classes,
    'data-page': kind === 'page' ? '' : undefined,
    'aria-current': isActive ? ('page' as const) : undefined,
    'data-active': isActive ? '' : undefined,
  };
  if (href !== undefined) {
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...common} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type="button" {...common} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
});

/* Page number or icon only button, 32x32. The current page is filled with a centered 1px stroke. */
export const PaginationLink = React.forwardRef<HTMLElement, ControlProps>(function PaginationLink(props, ref) {
  return <Control ref={ref} kind="page" {...props} />;
});

export const PaginationFirst = React.forwardRef<HTMLElement, ControlProps>(function PaginationFirst(
  { children = 'First', 'aria-label': ariaLabel = 'Go to first page', ...props },
  ref,
) {
  return (
    <Control ref={ref} kind="arrow" aria-label={ariaLabel} {...props}>
      <IconPageFirst />
      {children}
    </Control>
  );
});

export const PaginationPrevious = React.forwardRef<HTMLElement, ControlProps>(function PaginationPrevious(
  { children = 'Previous', 'aria-label': ariaLabel = 'Go to previous page', ...props },
  ref,
) {
  return (
    <Control ref={ref} kind="arrow" aria-label={ariaLabel} {...props}>
      <IconChevronLeft />
      {children}
    </Control>
  );
});

export const PaginationNext = React.forwardRef<HTMLElement, ControlProps>(function PaginationNext(
  { children = 'Next', 'aria-label': ariaLabel = 'Go to next page', ...props },
  ref,
) {
  return (
    <Control ref={ref} kind="arrow" aria-label={ariaLabel} {...props}>
      {children}
      <IconChevronRight />
    </Control>
  );
});

export const PaginationLast = React.forwardRef<HTMLElement, ControlProps>(function PaginationLast(
  { children = 'Last', 'aria-label': ariaLabel = 'Go to last page', ...props },
  ref,
) {
  return (
    <Control ref={ref} kind="arrow" aria-label={ariaLabel} {...props}>
      {children}
      <IconPageLast />
    </Control>
  );
});

/* Hidden pages: just the 16x16 icon, 12px from its neighbours */
export function PaginationEllipsis({ className, ...props }: React.ComponentPropsWithoutRef<'span'>) {
  return (
    <span className={cn('relative inline-flex h-[16px] w-[16px] items-center justify-center text-white', className)} {...props}>
      <IconOverflow />
      <span className="sr-only">More pages</span>
    </span>
  );
}
