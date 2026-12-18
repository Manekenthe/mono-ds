import * as React from 'react';
import { Progress } from '../ui/Progress';

const box: React.CSSProperties = { width: '100%', maxWidth: 260 };

export function ProgressDefault() {
  return (
    <div style={box}>
      <Progress value={54} aria-label="Progress" />
    </div>
  );
}

export function ProgressWithLabel() {
  return (
    <div style={box}>
      <Progress value={54} label="Preparing workspace" />
    </div>
  );
}

export function ProgressWithLabelAndValue() {
  return (
    <div style={box}>
      <Progress value={64} label="Storage usage" valueLabel="6.4/10 GB" />
    </div>
  );
}

export function ProgressSegmented() {
  return (
    <div style={box}>
      <Progress variant="segmented" value={60} label="Profile completion" valueLabel="60%" />
    </div>
  );
}
