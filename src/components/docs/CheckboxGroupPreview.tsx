import * as React from 'react';
import { Checkbox } from '../ui/Checkbox';
import { CheckboxGroup } from '../ui/CheckboxGroup';

// Each preview shows the default state (nothing selected) above the active state.
function Stack({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>{children}</div>;
}

// 1. Default
export function CheckboxGroupDefault() {
  return (
    <Stack>
      <CheckboxGroup>
        <Checkbox value="email">Email notifications</Checkbox>
        <Checkbox value="push">Push notifications</Checkbox>
        <Checkbox value="sms">SMS alerts</Checkbox>
      </CheckboxGroup>
      <CheckboxGroup defaultValue={['email', 'push', 'sms']}>
        <Checkbox value="email">Email notifications</Checkbox>
        <Checkbox value="push">Push notifications</Checkbox>
        <Checkbox value="sms">SMS alerts</Checkbox>
      </CheckboxGroup>
    </Stack>
  );
}

// 2. With disabled item
export function CheckboxGroupWithDisabledItem() {
  return (
    <Stack>
      <CheckboxGroup>
        <Checkbox value="pdf">PDF document</Checkbox>
        <Checkbox value="csv" disabled>CSV spreadsheet</Checkbox>
        <Checkbox value="json">JSON data</Checkbox>
      </CheckboxGroup>
      <CheckboxGroup defaultValue={['pdf', 'csv', 'json']}>
        <Checkbox value="pdf">PDF document</Checkbox>
        <Checkbox value="csv" disabled>CSV spreadsheet</Checkbox>
        <Checkbox value="json">JSON data</Checkbox>
      </CheckboxGroup>
    </Stack>
  );
}

// 3. Parent
export function CheckboxGroupParent() {
  return (
    <Stack>
      <CheckboxGroup parent="Select all permissions">
        <Checkbox value="view">View files</Checkbox>
        <Checkbox value="edit">Edit and upload files</Checkbox>
        <Checkbox value="share">Share with external users</Checkbox>
      </CheckboxGroup>
      <CheckboxGroup parent="Select all permissions" defaultValue={['view', 'edit']}>
        <Checkbox value="view">View files</Checkbox>
        <Checkbox value="edit">Edit and upload files</Checkbox>
        <Checkbox value="share">Share with external users</Checkbox>
      </CheckboxGroup>
    </Stack>
  );
}
