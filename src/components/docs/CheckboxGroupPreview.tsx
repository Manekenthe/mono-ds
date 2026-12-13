import * as React from 'react';
import { Checkbox } from '../ui/Checkbox';
import { CheckboxGroup } from '../ui/CheckboxGroup';

// 1. Default
export function CheckboxGroupDefault() {
  return (
    <CheckboxGroup>
      <Checkbox value="email">Email notifications</Checkbox>
      <Checkbox value="push">Push notifications</Checkbox>
      <Checkbox value="sms">SMS alerts</Checkbox>
    </CheckboxGroup>
  );
}

// 2. With disabled item
export function CheckboxGroupWithDisabledItem() {
  return (
    <CheckboxGroup>
      <Checkbox value="pdf">PDF document</Checkbox>
      <Checkbox value="csv" disabled>CSV spreadsheet</Checkbox>
      <Checkbox value="json">JSON data</Checkbox>
    </CheckboxGroup>
  );
}

// 3. Parent (starts partly selected so the indeterminate state is visible)
export function CheckboxGroupParent() {
  return (
    <CheckboxGroup parent="Select all permissions" defaultValue={['view', 'edit']}>
      <Checkbox value="view">View files</Checkbox>
      <Checkbox value="edit">Edit and upload files</Checkbox>
      <Checkbox value="share">Share with external users</Checkbox>
    </CheckboxGroup>
  );
}
