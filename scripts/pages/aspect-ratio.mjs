export default {
  name: 'Aspect Ratio',
  short: 'Keeps content in a fixed width to height ratio.',
  lead: 'A box that takes the width of its parent and sets its height from a ratio. Use it for images, video and placeholders.',
  previewFile: 'AspectRatioPreview',
  usageImport: `import { AspectRatio } from "@/components/ui/aspect-ratio"`,
  usageCode: `<AspectRatio ratio={16 / 9}>
  <img src="/photo.jpg" alt="Mountain lake" className="h-full w-full object-cover" />
</AspectRatio>`,
  examples: [
    {
      id: 'default', title: '16:9 Landscape', preview: 'AspectRatioDefault',
      desc: 'Video, hero images and thumbnails.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={16 / 9}>
    <span>16:9 (Landscape)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-4-3', title: '4:3 Landscape', preview: 'AspectRatio43',
      desc: 'Classic photo and presentation format.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={4 / 3}>
    <span>4:3 (Landscape)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-3-2', title: '3:2 Landscape', preview: 'AspectRatio32',
      desc: 'Standard camera photo.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={3 / 2}>
    <span>3:2 (Landscape)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'square', title: '1:1 Square', preview: 'AspectRatioSquare',
      desc: 'Avatars, product tiles and social posts.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={1}>
    <span>1:1 (Square)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-3-4', title: '3:4 Portrait', preview: 'AspectRatio34',
      desc: 'The 4:3 ratio turned to portrait.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={3 / 4}>
    <span>3:4 (Portrait)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-2-3', title: '2:3 Portrait', preview: 'AspectRatio23',
      desc: 'Posters, book covers and tall photos.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={2 / 3}>
    <span>2:3 (Portrait)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-9-16', title: '9:16 Portrait', preview: 'AspectRatio916',
      desc: 'Stories and vertical video.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={9 / 16}>
    <span>9:16 (Portrait)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ultrawide', title: '21:9 Ultrawide', preview: 'AspectRatio219',
      desc: 'Cinematic banners and ultrawide screens.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={21 / 9}>
    <span>21:9 (Ultrawide)</span>
  </AspectRatio>
</div>`,
    },
    {
      id: 'ratio-2-1', title: '2:1 Banner', preview: 'AspectRatio21',
      desc: 'Wide banners and cover images.',
      code: `<div className="w-full max-w-[400px]">
  <AspectRatio ratio={2}>
    <span>2:1 (Banner)</span>
  </AspectRatio>
</div>`,
    },
  ],
  anatomy: [
    ['Box', 'Background 1A1A1A, radius 8, overflow hidden'],
    ['Text', 'Geist Mono 14/20, regular, A0A0A0, centered in the box'],
    ['Size', 'Full width of the parent. The height follows from the ratio'],
    ['Ratio', 'Width divided by height. 16 / 9 is the default'],
  ],
  props: [
    { name: 'AspectRatio', rows: [
      ['ratio', 'number', '16 / 9'],
      ['className', 'string', 'undefined'],
      ['children', 'ReactNode', 'undefined'],
    ] },
  ],
};
