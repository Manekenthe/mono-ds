import * as React from 'react';
import { Spinner } from '../ui/Spinner';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export function SpinnerDefault() {
  return <Spinner />;
}

export function SpinnerSizes() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
      <Spinner size={32} />
    </div>
  );
}

export function SpinnerInInput() {
  return (
    <div style={{ width: '100%', maxWidth: 280 }}>
      <Input leadingIcon={<Spinner size={16} label="Searching" />} defaultValue="button" aria-label="Search components" />
    </div>
  );
}

export function SpinnerInButton() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button leadingIcon={<Spinner size={16} color="#121212" trackColor="rgba(18,18,18,0.2)" label="Saving" />} aria-busy="true">
        Saving
      </Button>
      <Button variant="outline" leadingIcon={<Spinner size={16} label="Loading" />} aria-busy="true">
        Loading
      </Button>
    </div>
  );
}
