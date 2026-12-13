export default {
  name: 'Checkbox Group',
  short: 'Related checkboxes with shared state.',
  lead: 'Groups related checkboxes and keeps their selected values in one place.',
  previewFile: 'CheckboxGroupPreview',
  usageImport: `import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"`,
  usageCode: `<CheckboxGroup defaultValue={["email"]}>
  <Checkbox value="email">Email notifications</Checkbox>
  <Checkbox value="push">Push notifications</Checkbox>
</CheckboxGroup>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'CheckboxGroupDefault', desc: '',
      code: `<CheckboxGroup defaultValue={["email", "push", "sms"]}>
  <Checkbox value="email">Email notifications</Checkbox>
  <Checkbox value="push">Push notifications</Checkbox>
  <Checkbox value="sms">SMS alerts</Checkbox>
</CheckboxGroup>`,
    },
    {
      id: 'with-disabled-item', title: 'With Disabled Item', preview: 'CheckboxGroupWithDisabledItem',
      desc: 'Disable a single item. The group keeps its state.',
      code: `<CheckboxGroup defaultValue={["pdf", "csv", "json"]}>
  <Checkbox value="pdf">PDF document</Checkbox>
  <Checkbox value="csv" disabled>CSV spreadsheet</Checkbox>
  <Checkbox value="json">JSON data</Checkbox>
</CheckboxGroup>`,
    },
    {
      id: 'parent', title: 'Parent', preview: 'CheckboxGroupParent',
      desc: 'The parent selects all items. It is checked when all items are, and indeterminate when only some are.',
      code: `<CheckboxGroup parent="Select all permissions" defaultValue={["view", "edit"]}>
  <Checkbox value="view">View files</Checkbox>
  <Checkbox value="edit">Edit and upload files</Checkbox>
  <Checkbox value="share">Share with external users</Checkbox>
</CheckboxGroup>`,
    },
  ],
  anatomy: [
    ['Group', 'Vertical list with a 12px gap between items'],
    ['Parent', 'Optional checkbox on top that controls all items'],
    ['Items', 'Checkboxes, indented 16px under a parent'],
  ],
  props: [
    { name: 'CheckboxGroup', rows: [
      ['value', 'string[]', 'undefined'],
      ['defaultValue', 'string[]', '[]'],
      ['onValueChange', '(value: string[]) => void', 'undefined'],
      ['parent', 'ReactNode', 'undefined'],
      ['disabled', 'boolean', 'false'],
    ] },
    { name: 'Checkbox (inside a group)', rows: [
      ['value', 'string', 'undefined'],
      ['disabled', 'boolean', 'false'],
    ] },
  ],
};
