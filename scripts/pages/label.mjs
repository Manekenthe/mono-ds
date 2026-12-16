export default {
  name: 'Label',
  short: 'Text caption for a form field.',
  lead: 'Names a form field and connects to it, so a click on the text focuses or toggles the field.',
  previewFile: 'LabelPreview',
  usageImport: `import { Label } from "@/components/ui/label"`,
  usageCode: `<Label htmlFor="name">Full name</Label>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'LabelDefault', desc: '',
      code: `<Label>Full name</Label>`,
    },
    {
      id: 'required', title: 'Required', preview: 'LabelRequired',
      desc: 'Adds a red asterisk after the text. It is visual only, so set required on the field as well.',
      code: `<Label required>Phone number</Label>`,
    },
    {
      id: 'with-input', title: 'With Input', preview: 'LabelWithInput',
      desc: 'Connect the label to the field with htmlFor and id. 8px between label and field.',
      code: `<div className="grid gap-2">
  <Label htmlFor="username">Username</Label>
  <Input id="username" placeholder="e.g. jane_doe" />
</div>`,
    },
    {
      id: 'with-checkbox', title: 'With Checkbox', preview: 'LabelWithCheckbox',
      desc: 'A checkbox without text, followed by a label. Clicking the label toggles the checkbox.',
      code: `<div className="flex items-center gap-2">
  <Checkbox id="remember" />
  <Label htmlFor="remember">Remember this device</Label>
</div>`,
    },
  ],
  anatomy: [
    ['Text', 'Geist Mono 14/20, regular, white'],
    ['Required mark', 'Asterisk EF4444 directly after the text'],
    ['Spacing', '8px to the field below, 8px to a checkbox on its left'],
  ],
  props: [
    { name: 'Label', rows: [
      ['required', 'boolean', 'false'],
      ['htmlFor', 'string', 'undefined'],
      ['...props', 'Native label attributes', '-'],
    ] },
  ],
};
