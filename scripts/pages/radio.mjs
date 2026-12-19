export default {
  name: 'Radio',
  short: 'Choose one option from a set.',
  lead: 'A group of options where exactly one can be selected. Arrow keys move between options.',
  previewFile: 'RadioPreview',
  usageImport: `import { RadioGroup } from "@/components/ui/radio-group"
import { Radio } from "@/components/ui/radio"`,
  usageCode: `<RadioGroup defaultValue="comfortable">
  <Radio value="compact">Compact</Radio>
  <Radio value="comfortable">Comfortable</Radio>
  <Radio value="spacious">Spacious</Radio>
</RadioGroup>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'RadioDefault', desc: '',
      code: `<RadioGroup defaultValue="comfortable">
  <Radio value="compact">Compact</Radio>
  <Radio value="comfortable">Comfortable</Radio>
  <Radio value="spacious">Spacious</Radio>
</RadioGroup>`,
    },
    {
      id: 'horizontal', title: 'Horizontal', preview: 'RadioHorizontal',
      desc: 'Set orientation to put the options in a row.',
      code: `<RadioGroup orientation="horizontal" defaultValue="system">
  <Radio value="light">Light</Radio>
  <Radio value="dark">Dark</Radio>
  <Radio value="system">System</Radio>
</RadioGroup>`,
    },
    {
      id: 'with-description', title: 'With Description', preview: 'RadioWithDescription',
      desc: 'A second line of smaller text under the title.',
      code: `<RadioGroup defaultValue="workspace">
  <Radio value="public" description="Visible to everyone online.">Public</Radio>
  <Radio value="workspace" description="Visible to workspace members.">Workspace only</Radio>
  <Radio value="private" description="Invited members only.">Private</Radio>
</RadioGroup>`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'RadioDisabled',
      desc: 'Disable a single option, or the whole group with disabled on RadioGroup.',
      code: `<RadioGroup>
  <Radio value="compact">Compact</Radio>
  <Radio value="comfortable" disabled>Comfortable</Radio>
  <Radio value="spacious">Spacious</Radio>
</RadioGroup>`,
    },
    {
      id: 'card', title: 'Card', preview: 'RadioCard',
      desc: 'The whole card is the click target. It lightens on hover, and the selected card keeps the light fill and gets a lighter stroke.',
      code: `<RadioGroup defaultValue="annual">
  <Radio card value="monthly" description="Pay month-to-month, cancel anytime.">Monthly billing</Radio>
  <Radio card value="annual" description="Billed once a year. Save 20%.">Annual billing</Radio>
</RadioGroup>`,
    },
    {
      id: 'form', title: 'Form', preview: 'RadioForm',
      desc: 'Name the group with a label through aria-labelledby. 16px between label, options and button.',
      code: `<form className="grid gap-4">
  <Label id="frequency">Select update frequency</Label>
  <RadioGroup defaultValue="daily" aria-labelledby="frequency">
    <Radio value="instant">Instant alerts</Radio>
    <Radio value="daily">Daily digest</Radio>
    <Radio value="weekly">Weekly summary</Radio>
  </RadioGroup>
  <Button type="submit">Save preferences</Button>
</form>`,
    },
  ],
  anatomy: [
    ['Circle', '16x16, fill 1A1A1A, 1px centered stroke 2A2A2A'],
    ['Selected', 'White dot 8x8 in the middle'],
    ['Title', 'Geist Mono 14/20, white, 8px from the circle'],
    ['Description', 'Geist Mono 12/16 medium, A0A0A0, directly under the title'],
    ['Disabled', 'Fill 141414, stroke 222222, title A0A0A0'],
    ['Card', 'Padding 16, radius 12. Default: fill 121212, stroke 2A2A2A. Hover: fill 1A1A1A. Selected: fill 1A1A1A, stroke A0A0A0'],
    ['Spacing', '8px between options'],
  ],
  props: [
    { name: 'RadioGroup', rows: [
      ['value', 'string', 'undefined'],
      ['defaultValue', 'string', 'undefined'],
      ['onValueChange', '(value: string) => void', 'undefined'],
      ['orientation', '"vertical" | "horizontal"', '"vertical"'],
      ['disabled', 'boolean', 'false'],
      ['name', 'string', 'generated'],
    ] },
    { name: 'Radio', rows: [
      ['value', 'string', 'required'],
      ['description', 'string', 'undefined'],
      ['card', 'boolean', 'false'],
      ['disabled', 'boolean', 'false'],
    ] },
  ],
};
