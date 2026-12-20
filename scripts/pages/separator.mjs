export default {
  name: 'Separator',
  short: 'Thin line between groups of content.',
  lead: 'Visually splits content into groups, either stacked in a list or side by side in a row.',
  previewFile: 'SeparatorPreview',
  usageImport: `import { Separator } from "@/components/ui/separator"`,
  usageCode: `<Separator />`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'SeparatorDefault',
      desc: 'A horizontal line that fills the width of its container.',
      code: `<div className="w-[260px]">
  <Separator />
</div>`,
    },
    {
      id: 'horizontal', title: 'Horizontal', preview: 'SeparatorHorizontal',
      desc: 'Splits stacked items. 16px between the line and the text on both sides.',
      code: `<div className="flex flex-col gap-4">
  <div>Account settings</div>
  <Separator />
  <div>Billing details</div>
  <Separator />
  <div>Security preferences</div>
</div>`,
    },
    {
      id: 'vertical', title: 'Vertical', preview: 'SeparatorVertical',
      desc: 'Splits items in a row. The line is as tall as the row, so give the parent a height.',
      code: `<div className="flex h-5 items-center gap-4">
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Support</div>
  <Separator orientation="vertical" />
  <div>Changelog</div>
</div>`,
    },
  ],
  anatomy: [
    ['Line', '1px, 2A2A2A'],
    ['Text', 'Geist Mono 14/20, regular, white'],
    ['Spacing', '16px between the line and the text'],
  ],
  props: [
    { name: 'Separator', rows: [
      ['orientation', '"horizontal" | "vertical"', '"horizontal"'],
      ['decorative', 'boolean', 'true'],
      ['className', 'string', 'undefined'],
    ] },
  ],
};
