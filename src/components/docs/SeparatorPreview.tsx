import * as React from 'react';
import { Separator } from '../ui/Separator';

const text: React.CSSProperties = { fontSize: 14, lineHeight: '20px', color: '#FFFFFF' };

export function SeparatorDefault() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Separator />
    </div>
  );
}

export function SeparatorHorizontal() {
  return (
    <div style={{ width: 'fit-content', maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={text}>Account settings</div>
      <Separator />
      <div style={text}>Billing details</div>
      <Separator />
      <div style={text}>Security preferences</div>
    </div>
  );
}

export function SeparatorVertical() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 20 }}>
      <div style={text}>Docs</div>
      <Separator orientation="vertical" />
      <div style={text}>Support</div>
      <Separator orientation="vertical" />
      <div style={text}>Changelog</div>
    </div>
  );
}
