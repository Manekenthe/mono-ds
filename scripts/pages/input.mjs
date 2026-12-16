export default {
  name: 'Input',
  short: 'Text entry field.',
  lead: 'A single-line field for entering text, with optional icons, a label and a button.',
  previewFile: 'InputPreview',
  usageImport: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"`,
  usageCode: `<Input placeholder="Enter text..." />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'InputDefault', desc: '',
      code: `<Input placeholder="Enter text..." />`,
    },
    {
      id: 'with-label', title: 'With Label', preview: 'InputWithLabel',
      desc: 'Connect a label with htmlFor and id. 8px between label and field.',
      code: `<div className="grid gap-2">
  <Label htmlFor="project">Project name</Label>
  <Input id="project" placeholder="e.g. Marketing Website" />
</div>`,
    },
    {
      id: 'with-button', title: 'With Button', preview: 'InputWithButton',
      desc: 'Put the field and a primary button in a row with 8px gap.',
      code: `<div className="flex gap-2">
  <Input className="flex-1" placeholder="Enter promo code" />
  <Button>Apply</Button>
</div>`,
    },
    {
      id: 'with-leading-icon', title: 'With Leading Icon', preview: 'InputWithLeadingIcon',
      desc: '',
      code: `<Input leadingIcon={<IconSearch />} placeholder="Search files..." />`,
    },
    {
      id: 'with-trailing-icon', title: 'With Trailing Icon', preview: 'InputWithTrailingIcon',
      desc: '',
      code: `<Input trailingIcon={<IconCalendar />} placeholder="Select date..." />`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'InputDisabled',
      desc: '',
      code: `<Input disabled defaultValue="Workspace ID: 4829" />`,
    },
    {
      id: 'password', title: 'Password', preview: 'InputPassword',
      desc: 'Typed characters are hidden.',
      code: `<Input type="password" placeholder="Enter your password" />`,
    },
    {
      id: 'form', title: 'Form', preview: 'InputForm',
      desc: 'Label, field and a full width button. 16px between field and button.',
      code: `<form className="grid gap-4">
  <div className="grid gap-2">
    <Label htmlFor="email">Work email</Label>
    <Input id="email" type="email" placeholder="name@company.com" />
  </div>
  <Button type="submit" className="w-full">Send invite</Button>
</form>`,
    },
    {
      id: 'file', title: 'File', preview: 'InputFile',
      desc: 'Click anywhere in the field to choose a file. The chosen file name replaces the placeholder text.',
      code: `<div className="grid gap-2">
  <Label htmlFor="file">Upload file</Label>
  <Input id="file" type="file" />
</div>`,
    },
  ],
  anatomy: [
    ['Field', 'Height 36: 8px vertical and 12px horizontal padding, radius 8, 1px centered stroke 2A2A2A'],
    ['Text', 'Geist Mono 14/20. Value is white, placeholder A0A0A0'],
    ['Icon', '16x16, A0A0A0, 8px from the text'],
    ['Hover', 'Stroke A0A0A0'],
    ['Focus', 'Stroke A0A0A0 and a 3px ring 2A2A2A around the field'],
    ['Disabled', 'Fill 141414, stroke 222222, text 2A2A2A'],
  ],
  props: [
    { name: 'Input', rows: [
      ['type', 'string', '"text"'],
      ['leadingIcon', 'ReactNode', 'undefined'],
      ['trailingIcon', 'ReactNode', 'undefined'],
      ['disabled', 'boolean', 'false'],
      ['className', 'string', 'undefined'],
      ['...props', 'Native input attributes (placeholder, value, onChange, ...)', '-'],
    ] },
    { name: 'Label', rows: [
      ['htmlFor', 'string', 'undefined'],
      ['...props', 'Native label attributes', '-'],
    ] },
  ],
};
