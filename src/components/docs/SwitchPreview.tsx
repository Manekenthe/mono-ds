import * as React from 'react';
import { Switch } from '../ui/Switch';
import { Button } from '../ui/Button';

const fit: React.CSSProperties = { width: 'fit-content', maxWidth: '100%' };

export function SwitchDefault() {
  return <Switch defaultChecked>Location Services</Switch>;
}

export function SwitchDisabled() {
  return <Switch disabled>Automatic updates</Switch>;
}

export function SwitchWithDescription() {
  return (
    <Switch defaultChecked description="News, tips, and product updates.">
      Marketing emails
    </Switch>
  );
}

export function SwitchCard() {
  return (
    <div style={fit}>
      <Switch card defaultChecked description="Send anonymous usage data.">
        Share analytics
      </Switch>
    </div>
  );
}

export function SwitchForm() {
  return (
    <form style={{ ...fit, display: 'grid', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
      <Switch defaultChecked>Enable desktop notifications</Switch>
      <Button type="submit" style={{ width: '100%' }}>Save changes</Button>
    </form>
  );
}
