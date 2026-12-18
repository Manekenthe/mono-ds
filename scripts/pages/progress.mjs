export default {
  name: 'Progress',
  short: 'Shows how far a task has come.',
  lead: 'A horizontal bar that fills as a task or a quota is used up, with an optional label and value above it.',
  previewFile: 'ProgressPreview',
  usageImport: `import { Progress } from "@/components/ui/progress"`,
  usageCode: `<Progress value={54} aria-label="Progress" />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'ProgressDefault',
      desc: 'Without a visible label, give the bar an aria-label.',
      code: `<Progress value={54} aria-label="Progress" />`,
    },
    {
      id: 'with-label', title: 'With Label', preview: 'ProgressWithLabel',
      desc: 'A label 8px above the bar.',
      code: `<Progress value={54} label="Preparing workspace" />`,
    },
    {
      id: 'with-label-and-value', title: 'With Label and Value', preview: 'ProgressWithLabelAndValue',
      desc: 'The value text sits on the right, in line with the label.',
      code: `<Progress value={64} label="Storage usage" valueLabel="6.4/10 GB" />`,
    },
    {
      id: 'segmented', title: 'Segmented', preview: 'ProgressSegmented',
      desc: 'The bar is drawn as thin lines, 4px apart. The count follows the width.',
      code: `<Progress variant="segmented" value={60} label="Profile completion" valueLabel="60%" />`,
    },
  ],
  anatomy: [
    ['Track', 'Height 6, full radius, fill 2A2A2A'],
    ['Progress', 'Height 6, full radius, fill FFFFFF'],
    ['Label and value', 'Geist Mono 14/20, white, 8px above the bar'],
    ['Segment', 'Line 1x16, active FFFFFF, inactive 2A2A2A, 4px between lines'],
  ],
  props: [
    { name: 'Progress', rows: [
      ['value', 'number', '0'],
      ['max', 'number', '100'],
      ['label', 'ReactNode', 'undefined'],
      ['valueLabel', 'ReactNode', 'undefined'],
      ['variant', '"default" | "segmented"', '"default"'],
      ['aria-label', 'string', 'undefined'],
    ] },
  ],
};
