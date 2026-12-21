import * as React from 'react';
import { Textarea } from '../ui/Textarea';
import { Label } from '../ui/Label';
import { Button } from '../ui/Button';

const box: React.CSSProperties = { width: '100%', maxWidth: 280 };

export function TextareaDefault() {
  return (
    <div style={box}>
      <Textarea placeholder="Type your message here..." aria-label="Message" />
    </div>
  );
}

export function TextareaWithLabel() {
  return (
    <div style={{ ...box, display: 'grid', gap: 8 }}>
      <Label htmlFor="textarea-bio">Short bio</Label>
      <Textarea id="textarea-bio" placeholder="Tell us a little about yourself" />
    </div>
  );
}

export function TextareaDisabled() {
  return (
    <div style={box}>
      <Textarea disabled placeholder="Comments are turned off" aria-label="Comments" />
    </div>
  );
}

export function TextareaForm() {
  return (
    <form style={{ ...box, display: 'grid', gap: 16 }} onSubmit={(e) => e.preventDefault()}>
      <div style={{ display: 'grid', gap: 8 }}>
        <Label htmlFor="textarea-feedback">Your feedback</Label>
        <Textarea id="textarea-feedback" placeholder="What could we improve?" />
      </div>
      <Button type="submit" style={{ width: '100%' }}>Send feedback</Button>
    </form>
  );
}
