export default {
  name: 'Slider',
  short: 'Range value selector.',
  lead: 'Pick a value, or a range of values, by dragging a handle or using the arrow keys.',
  previewFile: 'SliderPreview',
  usageImport: `import { Slider } from "@/components/ui/slider"`,
  usageCode: `<Slider defaultValue={[54]} aria-label="Slider" />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'SliderDefault',
      desc: 'The value is an array, one number per handle. Without a visible label, give the slider an aria-label.',
      code: `<Slider defaultValue={[54]} aria-label="Slider" />`,
    },
    {
      id: 'with-label', title: 'With Label', preview: 'SliderWithLabel',
      desc: 'A label 8px above the track.',
      code: `<Slider label="Volume" defaultValue={[54]} />`,
    },
    {
      id: 'with-label-and-value', title: 'With Label and Value', preview: 'SliderWithLabelAndValue',
      desc: 'The current value is shown on the right and follows the handle. Format it with formatValue.',
      code: `<Slider
  label="Opacity"
  showValue
  formatValue={(v) => \`\${v}%\`}
  defaultValue={[54]}
/>`,
    },
    {
      id: 'step', title: 'Step', preview: 'SliderStep',
      desc: 'The handle moves only between the steps. Marks put fixed labels under the track, placed by value.',
      code: `<Slider
  aria-label="Speed"
  min={0}
  max={2}
  step={1}
  defaultValue={[1]}
  marks={[
    { value: 0, label: "1x" },
    { value: 1, label: "2x" },
    { value: 2, label: "4x" },
  ]}
/>`,
    },
    {
      id: 'range', title: 'Range', preview: 'SliderRange',
      desc: 'Two values give two handles, and the track is filled between them. handleLabels shows each value under its handle.',
      code: `<Slider
  aria-label="Price"
  min={0}
  max={600}
  step={10}
  defaultValue={[120, 480]}
  handleLabels
  formatValue={(v) => \`$\${v}\`}
/>`,
    },
    {
      id: 'multiple', title: 'Multiple', preview: 'SliderMultiple',
      desc: 'Any number of handles. The fill runs from the first to the last one.',
      code: `<Slider
  aria-label="Threshold"
  defaultValue={[25, 50, 85]}
  handleLabels
  formatValue={(v) => \`\${v}%\`}
/>`,
    },
    {
      id: 'vertical', title: 'Vertical', preview: 'SliderVertical',
      desc: 'The slider takes the height of its parent. With inverted the lowest value is at the top and the fill starts there, without it the lowest value is at the bottom.',
      code: `<div className="h-[180px]">
  <Slider orientation="vertical" inverted defaultValue={[80]} aria-label="Level" />
</div>`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'SliderDisabled',
      desc: '',
      code: `<Slider disabled defaultValue={[54]} aria-label="Slider disabled" />`,
    },
  ],
  anatomy: [
    ['Track', 'Height 6, full radius, fill 1A1A1A'],
    ['Fill', 'Height 6, full radius, FFFFFF'],
    ['Handle', '16x16 circle, FFFFFF, 1px centered stroke 2A2A2A'],
    ['Top text', 'Geist Mono 14/20, white, 8px above the track'],
    ['Bottom text', 'Geist Mono 14/20, A0A0A0, 8px under the track'],
    ['Disabled', 'Track and handle fill 141414, handle stroke 222222'],
  ],
  props: [
    { name: 'Slider', rows: [
      ['value', 'number[]', 'undefined'],
      ['defaultValue', 'number[]', '[min]'],
      ['onValueChange', '(value: number[]) => void', 'undefined'],
      ['min', 'number', '0'],
      ['max', 'number', '100'],
      ['step', 'number', '1'],
      ['orientation', '"horizontal" | "vertical"', '"horizontal"'],
      ['inverted', 'boolean', 'false'],
      ['disabled', 'boolean', 'false'],
      ['label', 'ReactNode', 'undefined'],
      ['showValue', 'boolean', 'false'],
      ['handleLabels', 'boolean', 'false'],
      ['marks', '{ value: number; label: ReactNode }[]', 'undefined'],
      ['formatValue', '(value: number) => ReactNode', 'undefined'],
      ['minStepsBetweenThumbs', 'number', '0'],
    ] },
  ],
};
