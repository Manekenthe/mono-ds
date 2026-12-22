import * as React from 'react';
import { Button } from '../ui/Button';
import { Tooltip, TooltipTrigger, TooltipContent } from '../ui/Tooltip';

function IconStar() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8.00001 3.26L9.38001 6.05L9.61001 6.55L10.11 6.625L13.19 7.07L11 9.22L10.625 9.585L10.715 10.085L11.24 13.15L8.48501 11.705L8.00001 11.5L7.53501 11.745L4.78001 13.17L5.28001 10.105L5.37001 9.605L5.00001 9.22L2.79001 7.045L5.87001 6.6L6.37001 6.525L6.60001 6.025L8.00001 3.26ZM8.00001 1L5.72501 5.61L0.640015 6.345L4.32001 9.935L3.45001 15L8.00001 12.61L12.55 15L11.68 9.935L15.36 6.35L10.275 5.61L8.00001 1Z" fill="currentColor"/></svg>;
}
function IconAlignLeft() {
  return <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15 15H7.5C7.23478 15 6.98043 14.8946 6.79289 14.7071C6.60536 14.5196 6.5 14.2652 6.5 14V12C6.5 11.7348 6.60536 11.4804 6.79289 11.2929C6.98043 11.1054 7.23478 11 7.5 11H15C15.2652 11 15.5196 11.1054 15.7071 11.2929C15.8946 11.4804 16 11.7348 16 12V14C16 14.2652 15.8946 14.5196 15.7071 14.7071C15.5196 14.8946 15.2652 15 15 15ZM15 11.9995L7.5 12V14H15V11.9995ZM11 9H7.5C7.23478 9 6.98043 8.89464 6.79289 8.70711C6.60536 8.51957 6.5 8.26522 6.5 8V6C6.5 5.73478 6.60536 5.48043 6.79289 5.29289C6.98043 5.10536 7.23478 5 7.5 5H11C11.2652 5 11.5196 5.10536 11.7071 5.29289C11.8946 5.48043 12 5.73478 12 6V8C12 8.26522 11.8946 8.51957 11.7071 8.70711C11.5196 8.89464 11.2652 9 11 9ZM11 5.9995L7.5 6V8H11V5.9995ZM4 3H5V17H4V3Z" fill="currentColor"/></svg>;
}
function IconAlignCenter() {
  return <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M14 11H10.5V9H12C12.2651 8.9996 12.5192 8.89412 12.7067 8.70667C12.8941 8.51922 12.9996 8.26509 13 8V6C12.9996 5.73491 12.8941 5.48078 12.7067 5.29333C12.5192 5.10588 12.2651 5.0004 12 5H10.5V3H9.5V5H8C7.73491 5.0004 7.48078 5.10588 7.29333 5.29333C7.10588 5.48078 7.0004 5.73491 7 6V8C7.0004 8.26509 7.10588 8.51922 7.29333 8.70667C7.48078 8.89412 7.73491 8.9996 8 9H9.5V11H6C5.73491 11.0004 5.48078 11.1059 5.29333 11.2933C5.10588 11.4808 5.0004 11.7349 5 12V14C5.0004 14.2651 5.10588 14.5192 5.29333 14.7067C5.48078 14.8941 5.73491 14.9996 6 15H9.5V17H10.5V15H14C14.2651 14.9996 14.5192 14.8941 14.7067 14.7067C14.8941 14.5192 14.9996 14.2651 15 14V12C14.9996 11.7349 14.8941 11.4808 14.7067 11.2933C14.5192 11.1059 14.2651 11.0004 14 11ZM8 6H12V8H8V6ZM14 14H6V12H14V14Z" fill="currentColor"/></svg>;
}
function IconAlignRight() {
  return <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 14V12C4 11.7348 4.10536 11.4804 4.29289 11.2929C4.48043 11.1054 4.73478 11 5 11H12.5C12.7652 11 13.0196 11.1054 13.2071 11.2929C13.3946 11.4804 13.5 11.7348 13.5 12V14C13.5 14.2652 13.3946 14.5196 13.2071 14.7071C13.0196 14.8946 12.7652 15 12.5 15H5C4.73478 15 4.48043 14.8946 4.29289 14.7071C4.10536 14.5196 4 14.2652 4 14ZM5 14H12.5V12L5 11.9995V14ZM8 8V6C8 5.73478 8.10536 5.48043 8.29289 5.29289C8.48043 5.10536 8.73478 5 9 5H12.5C12.7652 5 13.0196 5.10536 13.2071 5.29289C13.3946 5.48043 13.5 5.73478 13.5 6V8C13.5 8.26522 13.3946 8.51957 13.2071 8.70711C13.0196 8.89464 12.7652 9 12.5 9H9C8.73478 9 8.48043 8.89464 8.29289 8.70711C8.10536 8.51957 8 8.26522 8 8ZM9 8H12.5V6L9 5.9995V8ZM16 17H15V3H16V17Z" fill="currentColor"/></svg>;
}

function Tip({ label, children, side }: { label: string; children: React.ReactNode; side?: 'top' | 'right' | 'bottom' | 'left' }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  );
}

export function TooltipDefault() {
  return <Tip label="Copy link"><Button variant="outline">Share</Button></Tip>;
}
export function TooltipLeft() {
  return <Tip side="left" label="Undo last action"><Button variant="outline">Undo</Button></Tip>;
}
export function TooltipTop() {
  return <Tip side="top" label="Manage your preferences"><Button variant="outline">Settings</Button></Tip>;
}
export function TooltipRight() {
  return <Tip side="right" label="Go to next step"><Button variant="outline">Next</Button></Tip>;
}
export function TooltipBottom() {
  return <Tip side="bottom" label="Open documentation"><Button variant="outline">Help</Button></Tip>;
}
export function TooltipWithIcon() {
  return <Tip label="Add to favorites"><Button variant="outline" leadingIcon={<IconStar />}>Favorite</Button></Tip>;
}
export function TooltipIconGroup() {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <Tip label="Align left"><Button variant="outline" iconOnly={<IconAlignLeft />} aria-label="Align left" /></Tip>
      <Tip label="Align center"><Button variant="outline" iconOnly={<IconAlignCenter />} aria-label="Align center" /></Tip>
      <Tip label="Align right"><Button variant="outline" iconOnly={<IconAlignRight />} aria-label="Align right" /></Tip>
    </div>
  );
}
