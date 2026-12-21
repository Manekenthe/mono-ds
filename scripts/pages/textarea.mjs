export default {
  name: 'Textarea',
  short: 'Multi-line text entry field.',
  lead: 'A field for longer text. It can be resized vertically from the bottom right corner.',
  previewFile: 'TextareaPreview',
  usageImport: `import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"`,
  usageCode: `<Textarea placeholder="Type your message here..." />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'TextareaDefault', desc: '',
      code: `<Textarea placeholder="Type your message here..." />`,
    },
    {
      id: 'with-label', title: 'With Label', preview: 'TextareaWithLabel',
      desc: 'Connect a label with htmlFor and id. 8px between label and field.',
      code: `<div className="grid gap-2">
  <Label htmlFor="bio">Short bio</Label>
  <Textarea id="bio" placeholder="Tell us a little about yourself" />
</div>`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'TextareaDisabled', desc: '',
      code: `<Textarea disabled placeholder="Comments are turned off" />`,
    },
    {
      id: 'form', title: 'Form', preview: 'TextareaForm',
      desc: 'Label, field and a full width button. 8px between label and field, 16px before the button.',
      code: `<form className="grid gap-4">
  <div className="grid gap-2">
    <Label htmlFor="feedback">Your feedback</Label>
    <Textarea id="feedback" placeholder="What could we improve?" />
  </div>
  <Button type="submit" className="w-full">Send feedback</Button>
</form>`,
    },
  ],
  anatomy: [
    ['Field', 'Background 121212, stroke 1px 2A2A2A, radius 12, padding 12'],
    ['Text', 'Geist Mono 14/20. Placeholder A0A0A0, typed text FFFFFF'],
    ['Hover and focus', 'Stroke A0A0A0, focus adds a 3px ring 2A2A2A'],
    ['Disabled', 'Background 141414, stroke 222222, text 2A2A2A'],
    ['Label', 'Geist Mono 14/20, white, 8px above the field'],
    ['Resize', 'Handle in the bottom right corner, vertical only'],
  ],
  props: [
    { name: 'Textarea', rows: [
      ['rows', 'number', '4'],
      ['placeholder', 'string', 'undefined'],
      ['disabled', 'boolean', 'false'],
      ['...props', 'Native textarea attributes (value, onChange, name, id, ...)', '-'],
    ] },
  ],
};
