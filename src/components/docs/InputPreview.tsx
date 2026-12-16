import * as React from 'react';
import { Input, IconSearch, IconCalendar } from '../ui/Input';
import { Label } from '../ui/Label';
import { Button } from '../ui/Button';

const box: React.CSSProperties = { width: '100%', maxWidth: 280 };

// 1. Default
export function InputDefault() {
  return (
    <div style={box}>
      <Input placeholder="Enter text..." />
    </div>
  );
}

// 2. With label
export function InputWithLabel() {
  return (
    <div style={{ ...box, display: 'grid', gap: 8 }}>
      <Label htmlFor="input-project">Project name</Label>
      <Input id="input-project" placeholder="e.g. Marketing Website" />
    </div>
  );
}

// 3. With button
export function InputWithButton() {
  return (
    <div style={{ ...box, display: 'flex', gap: 8 }}>
      <Input className="flex-1" placeholder="Enter promo code" aria-label="Promo code" />
      <Button>Apply</Button>
    </div>
  );
}

// 4. With leading icon
export function InputWithLeadingIcon() {
  return (
    <div style={box}>
      <Input leadingIcon={<IconSearch />} placeholder="Search files..." aria-label="Search files" />
    </div>
  );
}

// 5. With trailing icon
export function InputWithTrailingIcon() {
  return (
    <div style={box}>
      <Input trailingIcon={<IconCalendar />} placeholder="Select date..." aria-label="Date" />
    </div>
  );
}

// 6. Disabled
export function InputDisabled() {
  return (
    <div style={box}>
      <Input disabled defaultValue="Workspace ID: 4829" aria-label="Workspace ID" />
    </div>
  );
}

// 7. Password
export function InputPassword() {
  return (
    <div style={box}>
      <Input type="password" placeholder="Enter your password" aria-label="Password" />
    </div>
  );
}

// 8. Form
export function InputForm() {
  return (
    <form style={{ ...box, display: 'grid', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ display: 'grid', gap: 8 }}>
        <Label htmlFor="input-email">Work email</Label>
        <Input id="input-email" type="email" placeholder="name@company.com" />
      </div>
      <Button type="submit" style={{ width: '100%' }}>Send invite</Button>
    </form>
  );
}

// 9. File
export function InputFile() {
  return (
    <div style={{ ...box, display: 'grid', gap: 8 }}>
      <Label htmlFor="input-file">Upload file</Label>
      <Input id="input-file" type="file" />
    </div>
  );
}
