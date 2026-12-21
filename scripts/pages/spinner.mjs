export default {
  name: 'Spinner',
  short: 'Indicates that something is loading.',
  lead: 'A small rotating arc for loading states, on its own or inside other components.',
  previewFile: 'SpinnerPreview',
  usageImport: `import { Spinner } from "@/components/ui/spinner"`,
  usageCode: `<Spinner />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'SpinnerDefault', desc: '',
      code: `<Spinner />`,
    },
    {
      id: 'sizes', title: 'Sizes', preview: 'SpinnerSizes',
      desc: 'Four sizes: 16, 20 (default), 24 and 32px. The line stays 2px.',
      code: `<Spinner size={16} />
<Spinner size={20} />
<Spinner size={24} />
<Spinner size={32} />`,
    },
    {
      id: 'in-input', title: 'In Input', preview: 'SpinnerInInput',
      desc: 'Use the 16px spinner as the leading or trailing icon of an input.',
      code: `<Input
  leadingIcon={<Spinner size={16} label="Searching" />}
  defaultValue="button"
  aria-label="Search components"
/>`,
    },
    {
      id: 'in-button', title: 'In Button', preview: 'SpinnerInButton',
      desc: 'A 16px spinner before the label. On a white button the arc is dark, so set color and trackColor.',
      code: `<Button leadingIcon={<Spinner size={16} color="#121212" trackColor="rgba(18,18,18,0.2)" />} aria-busy="true">
  Saving
</Button>
<Button variant="outline" leadingIcon={<Spinner size={16} />} aria-busy="true">
  Loading
</Button>`,
    },
  ],
  anatomy: [
    ['Track', '2px, 2A2A2A'],
    ['Arc', '2px, FFFFFF, round ends, a quarter of the circle'],
    ['Sizes', '16, 20, 24 and 32px'],
    ['Animation', 'sweep: 0.95s steady rotation. whip: 1.15s swing with a pause'],
  ],
  props: [
    { name: 'Spinner', rows: [
      ['size', '16 | 20 | 24 | 32', '20'],
      ['animation', '"sweep" | "whip"', '"sweep"'],
      ['color', 'string', '"#FFFFFF"'],
      ['trackColor', 'string', '"#2A2A2A"'],
      ['label', 'string', '"Loading"'],
    ] },
  ],
};
