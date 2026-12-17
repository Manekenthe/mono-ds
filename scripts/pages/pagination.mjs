const full = `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious /></PaginationItem>
    <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext /></PaginationItem>
  </PaginationContent>
</Pagination>`;

export default {
  name: 'Pagination',
  short: 'Navigation between pages of content.',
  lead: 'Lets the user move between pages with page numbers, previous and next arrows, and first and last shortcuts.',
  previewFile: 'PaginationPreview',
  usageImport: `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"`,
  usageCode: full,
  examples: [
    { id: 'default', title: 'Default', preview: 'PaginationDefault', wide: true, desc: '', code: full },
    {
      id: 'numbers', title: 'Numbers', preview: 'PaginationNumbers',
      desc: 'Page numbers only. Mark the current page with isActive.',
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink isActive>3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink>4</PaginationLink></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    {
      id: 'icons-only', title: 'Icons Only', preview: 'PaginationIconsOnly',
      desc: 'Square buttons with only a chevron. Give each an aria-label.',
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationLink aria-label="Go to previous page"><IconChevronLeft /></PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink aria-label="Go to next page"><IconChevronRight /></PaginationLink>
    </PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    {
      id: 'arrows', title: 'Arrows', preview: 'PaginationArrows',
      desc: 'Previous and next with a label. The two buttons sit 4px apart, set with gap-1 on PaginationContent.',
      code: `<Pagination>
  <PaginationContent className="gap-1">
    <PaginationItem><PaginationPrevious /></PaginationItem>
    <PaginationItem><PaginationNext /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    {
      id: 'with-ellipsis', title: 'With Ellipsis', preview: 'PaginationWithEllipsis', wide: true,
      desc: 'Shows that more pages exist than are listed.',
      code: full,
    },
    {
      id: 'with-first-last', title: 'With First Last', preview: 'PaginationWithFirstLast', wide: true,
      desc: 'Adds shortcuts to the first and the last page.',
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationFirst /></PaginationItem>
    <PaginationItem><PaginationPrevious /></PaginationItem>
    <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext /></PaginationItem>
    <PaginationItem><PaginationLast /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
  ],
  anatomy: [
    ['Page', '32x32 button, radius 8, Geist Mono 14/20 white, 4px between pages'],
    ['Current page', 'Fill 1A1A1A with a 1px centered stroke 2A2A2A'],
    ['Hover', 'Fill 1A1A1A'],
    ['Arrow', 'Icon and label, 4px apart, padding 12/6, height 32'],
    ['Ellipsis', '16x16 icon, 12px from its neighbours'],
    ['Groups', '12px between arrows, page numbers and ellipsis. Previous and next on their own: 4px'],
  ],
  props: [
    { name: 'PaginationLink', rows: [
      ['isActive', 'boolean', 'false'],
      ['href', 'string', 'undefined'],
      ['...props', 'Native a or button attributes. A link is rendered when href is set, otherwise a button', '-'],
    ] },
    { name: 'PaginationFirst / Previous / Next / Last', rows: [
      ['children', 'ReactNode', '"First" | "Previous" | "Next" | "Last"'],
      ['href', 'string', 'undefined'],
      ['...props', 'Same as PaginationLink', '-'],
    ] },
  ],
};
