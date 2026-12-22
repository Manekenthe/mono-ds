const tip = (label, btn, side) => `<Tooltip>
  <TooltipTrigger asChild>
    ${btn}
  </TooltipTrigger>
  <TooltipContent${side ? ` side="${side}"` : ''}>${label}</TooltipContent>
</Tooltip>`;

export default {
  name: 'Tooltip',
  short: 'Short hint shown on hover or focus.',
  lead: 'A small label with a pointer that explains the element it is attached to. It opens on hover and on keyboard focus.',
  previewFile: 'TooltipPreview',
  usageImport: `import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"`,
  usageCode: tip('Copy link', '<Button variant="outline">Share</Button>'),
  examples: [
    {
      id: 'default', title: 'Default', preview: 'TooltipDefault',
      desc: 'Hover or focus the button. The tooltip opens above it with 8px between them.',
      code: tip('Copy link', '<Button variant="outline">Share</Button>'),
    },
    {
      id: 'left', title: 'Left', preview: 'TooltipLeft',
      desc: 'Opens to the left of the button.',
      code: tip('Undo last action', '<Button variant="outline">Undo</Button>', 'left'),
    },
    {
      id: 'top', title: 'Top', preview: 'TooltipTop',
      desc: 'Opens above the button. This is the default.',
      code: tip('Manage your preferences', '<Button variant="outline">Settings</Button>', 'top'),
    },
    {
      id: 'right', title: 'Right', preview: 'TooltipRight',
      desc: 'Opens to the right of the button.',
      code: tip('Go to next step', '<Button variant="outline">Next</Button>', 'right'),
    },
    {
      id: 'bottom', title: 'Bottom', preview: 'TooltipBottom',
      desc: 'Opens below the button.',
      code: tip('Open documentation', '<Button variant="outline">Help</Button>', 'bottom'),
    },
    {
      id: 'with-icon', title: 'With Icon', preview: 'TooltipWithIcon',
      desc: 'A button with an icon and a label.',
      code: tip('Add to favorites', '<Button variant="outline" leadingIcon={<StarIcon />}>Favorite</Button>'),
    },
    {
      id: 'icon-group', title: 'Icon Group', preview: 'TooltipIconGroup',
      desc: 'Icon buttons need a tooltip, because the icon alone does not say what the button does. Each button has its own.',
      code: `<div className="flex gap-1">
  ${tip('Align left', '<Button variant="outline" iconOnly={<AlignLeftIcon />} aria-label="Align left" />').replace(/\n/g, '\n  ')}
  ${tip('Align center', '<Button variant="outline" iconOnly={<AlignCenterIcon />} aria-label="Align center" />').replace(/\n/g, '\n  ')}
  ${tip('Align right', '<Button variant="outline" iconOnly={<AlignRightIcon />} aria-label="Align right" />').replace(/\n/g, '\n  ')}
</div>`,
    },
  ],
  anatomy: [
    ['Text', 'Geist Mono 14/20, regular, white'],
    ['Box', 'Padding 12 / 8, radius 8, background 121212, stroke 1px 2A2A2A'],
    ['Pointer', 'About 14x6px, same fill and stroke as the box'],
    ['Spacing', '8px between the tooltip and the button'],
    ['Motion', 'Fades in with a 4px slide in 150ms after a 200ms delay'],
  ],
  props: [
    { name: 'Tooltip', rows: [
      ['delayDuration', 'number (ms)', '200'],
      ['open', 'boolean', 'undefined'],
      ['defaultOpen', 'boolean', 'false'],
      ['onOpenChange', '(open: boolean) => void', 'undefined'],
    ] },
    { name: 'TooltipContent', rows: [
      ['side', '"top" | "right" | "bottom" | "left"', '"top"'],
      ['sideOffset', 'number', '8'],
      ['align', '"start" | "center" | "end"', '"center"'],
    ] },
  ],
};
