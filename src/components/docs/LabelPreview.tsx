import * as React from 'react';
import { Label } from '../ui/Label';
import { Input } from '../ui/Input';
import { Checkbox } from '../ui/Checkbox';

const box: React.CSSProperties = { width: '100%', maxWidth: 280 };

// 1. Default
export function LabelDefault() {
  return <Label>Full name</Label>;
}

// 2. Required
export function LabelRequired() {
  return <Label required>Phone number</Label>;
}

// 3. With input
export function LabelWithInput() {
  return (
    <div style={{ ...box, display: 'grid', gap: 8 }}>
      <Label htmlFor="label-username">Username</Label>
      <Input id="label-username" placeholder="e.g. jane_doe" />
    </div>
  );
}

// 4. With checkbox
export function LabelWithCheckbox() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Checkbox id="label-remember" />
      <Label htmlFor="label-remember">Remember this device</Label>
    </div>
  );
}
