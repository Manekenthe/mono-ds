export default {
  name: 'Toggle',
  short: 'A button that switches on and off.',
  lead: 'A two-state button. Pressed means on. Use it for a single option such as bold, mute or favorite, or group several in a Toggle Group.',
  previewFile: 'TogglePreview',
  usageImport: `import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle"`,
  usageCode: `<Toggle>Mute</Toggle>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'ToggleDefault',
      desc: 'Transparent until hovered or pressed. Both states use a 1A1A1A background.',
      code: `<Toggle>Mute</Toggle>`,
    },
    {
      id: 'outline', title: 'Outline', preview: 'ToggleOutline',
      desc: 'Adds a 1px 2A2A2A stroke.',
      code: `<Toggle variant="outline">Italic</Toggle>`,
    },
    {
      id: 'with-icon', title: 'With Icon', preview: 'ToggleWithIcon',
      desc: '16px icon, 8px before the text.',
      code: `<Toggle variant="outline">
  <BookmarkIcon />
  Bookmark
</Toggle>`,
    },
    {
      id: 'icon-only', title: 'Icon Only', preview: 'ToggleIconOnly',
      desc: 'Square button with equal padding. Add an aria-label.',
      code: `<Toggle variant="outline" iconOnly aria-label="Favorite">
  <StarIcon />
</Toggle>`,
    },
    {
      id: 'disabled', title: 'Disabled', preview: 'ToggleDisabled', desc: '',
      code: `<Toggle variant="outline" disabled>Locked</Toggle>`,
    },
    {
      id: 'icon-group', title: 'Icon Group', preview: 'ToggleIconGroup',
      desc: 'Toggle Group keeps one item pressed at a time. 4px between the buttons. Use type="multiple" to allow several.',
      code: `<ToggleGroup type="single" aria-label="Text alignment">
  <ToggleGroupItem value="left" variant="outline" iconOnly aria-label="Align left">
    <AlignLeftIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" variant="outline" iconOnly aria-label="Align center">
    <AlignCenterIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="right" variant="outline" iconOnly aria-label="Align right">
    <AlignRightIcon />
  </ToggleGroupItem>
</ToggleGroup>`,
    },
  ],
  anatomy: [
    ['Button', 'Geist Mono 14/20, white, padding 12 / 8, radius 8'],
    ['Hover and pressed', 'Background 1A1A1A'],
    ['Outline', '1px stroke 2A2A2A, also on hover and pressed'],
    ['Icon', '16px, white, 8px before the text. Icon only: 32x32, padding 8'],
    ['Disabled', 'Background 141414, stroke 222222, text A0A0A0'],
    ['Group', '32x32 buttons with 16px icons, 4px between them'],
  ],
  props: [
    { name: 'Toggle', rows: [
      ['variant', '"default" | "outline"', '"default"'],
      ['pressed', 'boolean', 'undefined'],
      ['defaultPressed', 'boolean', 'false'],
      ['onPressedChange', '(pressed: boolean) => void', 'undefined'],
      ['iconOnly', 'boolean', 'false'],
      ['disabled', 'boolean', 'false'],
    ] },
    { name: 'ToggleGroup', rows: [
      ['type', '"single" | "multiple"', '"single"'],
      ['value', 'string | string[]', 'undefined'],
      ['defaultValue', 'string | string[]', 'undefined'],
      ['onValueChange', '(value: string | string[]) => void', 'undefined'],
    ] },
    { name: 'ToggleGroupItem', rows: [
      ['value', 'string', '-'],
      ['variant', '"default" | "outline"', '"default"'],
    ] },
  ],
};
