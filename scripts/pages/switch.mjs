export default {
  name: 'Switch',
  short: 'Toggle between two states.',
  lead: 'Turns a single setting on or off, and the change takes effect right away.',
  previewFile: 'SwitchPreview',
  usageImport: `import { Switch } from "@/components/ui/switch"`,
  usageCode: `<Switch defaultChecked>Location Services</Switch>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'SwitchDefault', desc: '',
      code: `<Switch defaultChecked>Location Services</Switch>`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'SwitchDisabled', desc: '',
      code: `<Switch disabled>Automatic updates</Switch>`,
    },
    {
      id: 'with-description', title: 'With Description', preview: 'SwitchWithDescription',
      desc: 'A second line of smaller text under the label.',
      code: `<Switch defaultChecked description="News, tips, and product updates.">
  Marketing emails
</Switch>`,
    },
    {
      id: 'card', title: 'Card', preview: 'SwitchCard',
      desc: 'The whole card is the click target, with the switch on the right.',
      code: `<Switch card defaultChecked description="Send anonymous usage data.">
  Share analytics
</Switch>`,
    },
    {
      id: 'form', title: 'Form', preview: 'SwitchForm',
      desc: 'A switch followed by a full width button. 16px between them.',
      code: `<form className="grid gap-4">
  <Switch defaultChecked>Enable desktop notifications</Switch>
  <Button type="submit" className="w-full">Save changes</Button>
</form>`,
    },
  ],
  anatomy: [
    ['Track', '40x22, full radius. Off: 2A2A2A. On: FFFFFF'],
    ['Thumb', '18x18 circle, 121212, 2px from the track edge'],
    ['Label', 'Geist Mono 14/20, white, 8px from the switch'],
    ['Description', 'Geist Mono 12/16 medium, A0A0A0, directly under the label'],
    ['Disabled', 'Track 141414, thumb 222222, label A0A0A0'],
    ['Card', 'Padding 16, radius 12, stroke 2A2A2A, hover fill 1A1A1A'],
  ],
  props: [
    { name: 'Switch', rows: [
      ['checked', 'boolean', 'undefined'],
      ['defaultChecked', 'boolean', 'false'],
      ['onCheckedChange', '(checked: boolean) => void', 'undefined'],
      ['description', 'string', 'undefined'],
      ['card', 'boolean', 'false'],
      ['disabled', 'boolean', 'false'],
      ['...props', 'Native input attributes (name, value, id, ...)', '-'],
    ] },
  ],
};
