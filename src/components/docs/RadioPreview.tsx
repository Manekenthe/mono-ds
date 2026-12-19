import * as React from 'react';
import { RadioGroup } from '../ui/RadioGroup';
import { Radio } from '../ui/Radio';
import { Label } from '../ui/Label';
import { Button } from '../ui/Button';

const fit: React.CSSProperties = { width: 'fit-content', maxWidth: '100%' };

// 1. Default
export function RadioDefault() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      <Radio value="compact">Compact</Radio>
      <Radio value="comfortable">Comfortable</Radio>
      <Radio value="spacious">Spacious</Radio>
    </RadioGroup>
  );
}

// 2. Horizontal
export function RadioHorizontal() {
  return (
    <RadioGroup orientation="horizontal" defaultValue="system" aria-label="Theme">
      <Radio value="light">Light</Radio>
      <Radio value="dark">Dark</Radio>
      <Radio value="system">System</Radio>
    </RadioGroup>
  );
}

// 3. With description
export function RadioWithDescription() {
  return (
    <RadioGroup defaultValue="workspace" aria-label="Visibility">
      <Radio value="public" description="Visible to everyone online.">Public</Radio>
      <Radio value="workspace" description="Visible to workspace members.">Workspace only</Radio>
      <Radio value="private" description="Invited members only.">Private</Radio>
    </RadioGroup>
  );
}

// 4. Disabled
export function RadioDisabled() {
  return (
    <RadioGroup aria-label="Density disabled">
      <Radio value="compact">Compact</Radio>
      <Radio value="comfortable" disabled>Comfortable</Radio>
      <Radio value="spacious">Spacious</Radio>
    </RadioGroup>
  );
}

// 5. Card
export function RadioCard() {
  return (
    <div style={fit}>
      <RadioGroup defaultValue="annual" aria-label="Billing" style={{ alignItems: 'stretch' }}>
        <Radio card value="monthly" description="Pay month-to-month, cancel anytime.">Monthly billing</Radio>
        <Radio card value="annual" description="Billed once a year. Save 20%.">Annual billing</Radio>
      </RadioGroup>
    </div>
  );
}

// 6. Form
export function RadioForm() {
  return (
    <form style={{ ...fit, display: 'grid', gap: 16, justifyItems: 'start' }} onSubmit={(e) => e.preventDefault()}>
      <Label id="radio-frequency">Select update frequency</Label>
      <RadioGroup defaultValue="daily" aria-labelledby="radio-frequency">
        <Radio value="instant">Instant alerts</Radio>
        <Radio value="daily">Daily digest</Radio>
        <Radio value="weekly">Weekly summary</Radio>
      </RadioGroup>
      <Button type="submit">Save preferences</Button>
    </form>
  );
}
