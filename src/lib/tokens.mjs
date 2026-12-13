// Single source of truth for the Mono DS foundation.
// Derived from what the components use today. Edit here, then run `npm run tokens`.

export const colors = {
  core: [
    { name: 'neutral', value: '#121212', usage: 'Page canvas, preview and code boxes, default card background' },
    { name: 'surface', value: '#1A1A1A', alias: 'tertiary', usage: 'Raised surfaces: checkbox box, outline badge, hovered and selected cards' },
    { name: 'border', value: '#2A2A2A', alias: 'secondary', usage: 'Default 1px stroke; fill of the secondary button and badge' },
    { name: 'muted', value: '#A0A0A0', usage: 'Secondary text, descriptions, icons, selected-card border' },
    { name: 'on-surface', value: '#FFFFFF', usage: 'Primary text and icons; white fill of the default button and badge' },
    { name: 'on-surface-hover', value: '#DFDFDF', usage: 'Hover of white fills, checked checkbox' },
  ],
  status: [
    { name: 'primary', value: '#0071FC', hover: '#0062DC', subtle: '#11171E', usage: 'Information, focus ring; info button, badge and alert' },
    { name: 'success', value: '#22C55E', hover: '#1DB052', subtle: '#131B16', usage: 'Success button, badge and alert; online status' },
    { name: 'warning', value: '#E36209', hover: '#C65608', subtle: '#1C1612', usage: 'Warning button, badge and alert; idle status' },
    { name: 'error', value: '#EF4444', hover: '#D03B3B', subtle: '#1D1515', usage: 'Destructive button, badge and alert; do not disturb status' },
  ],
  other: [
    { name: 'secondary-hover', value: '#252525', usage: 'Hover of the secondary button' },
    { name: 'surface-disabled', value: '#141414', usage: 'Fill of a disabled unchecked checkbox' },
    { name: 'border-disabled', value: '#222222', usage: 'Stroke of a disabled unchecked checkbox' },
    { name: 'accent', value: '#55CFFF', usage: 'Code syntax: tags and brackets' },
    { name: 'purple', value: '#6F42C1', usage: 'Code syntax: props' },
  ],
};

export const typography = {
  family: { name: 'Geist Mono', stack: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" },
  weights: [
    { name: 'regular', value: 400, usage: 'Body text, breadcrumb, checkbox label' },
    { name: 'medium', value: 500, usage: 'Headings, badges, descriptions' },
  ],
  scale: [
    { name: '2xs', size: 10, line: 14, usage: 'Badge, small' },
    { name: 'xs', size: 12, line: 16, usage: 'Badge, descriptions, table cells' },
    { name: 'sm', size: 14, line: 20, usage: 'Default UI text: buttons, alerts, labels, breadcrumb' },
    { name: 'base', size: 16, line: 24, usage: 'Page description (docs)' },
    { name: 'lg', size: 18, line: 32, usage: 'Section headings (docs)' },
    { name: 'xl', size: 20, line: 32, usage: 'Page titles (docs)' },
  ],
};

export const spacing = [
  { value: 2, scope: 'component', usage: 'Badge vertical padding' },
  { value: 4, scope: 'component', usage: 'Icon to label, title to description' },
  { value: 8, scope: 'component', usage: 'Default gap between items and controls' },
  { value: 12, scope: 'component', usage: 'Large badge horizontal padding' },
  { value: 16, scope: 'component', usage: 'Card padding' },
  { value: 24, scope: 'docs', usage: 'Code block padding, preview padding on small screens' },
  { value: 32, scope: 'docs', usage: 'Preview and main content padding' },
  { value: 48, scope: 'docs', usage: 'Gap between sections' },
  { value: 60, scope: 'docs', usage: 'Preview horizontal padding on desktop' },
];

export const radius = [
  { name: 'sm', value: 4, usage: 'Badge, checkbox box' },
  { name: 'md', value: 8, usage: 'Button, accordion cards, docs tabs and preview boxes' },
  { name: 'lg', value: 12, usage: 'Alert, checkbox card' },
  { name: 'xl', value: 16, usage: 'Docs main content container' },
  { name: 'full', value: 9999, usage: 'Avatar, pill badge, circle checkbox, status dot' },
];

export const border = {
  widths: [
    { name: 'default', value: 1, usage: 'Strokes on boxes, badges, cards and alerts' },
    { name: 'ring', value: 1.5, usage: 'Avatar ring that separates overlapping avatars' },
  ],
  focus: { width: 1, offset: 2, color: 'primary' },
};

export const motion = [
  { name: 'fast', value: '150ms', usage: 'Hover transitions: background, border, color' },
  { name: 'accordion-open', value: '300ms', easing: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'Accordion content opens' },
  { name: 'accordion-close', value: '200ms', easing: 'cubic-bezier(0.4, 0, 1, 1)', usage: 'Accordion content closes' },
  { name: 'dialog-open', value: '220ms', easing: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'Dialog opens: opacity 0 to 1, scale 0.95 to 1, translate Y 8px to 0' },
  { name: 'popover-open', value: '220ms', easing: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'Popover opens: opacity 0 to 1, scale 0.95 to 1, slides 8px from the trigger' },
  { name: 'popover-close', value: '150ms', easing: 'cubic-bezier(0.4, 0, 1, 1)', usage: 'Popover closes, reverse of opening' },
  { name: 'dialog-close', value: '150ms', easing: 'cubic-bezier(0.4, 0, 1, 1)', usage: 'Dialog closes, reverse of opening' },
];

export const icons = [
  { name: 'sm', value: 12, usage: 'Badge icons, checkbox checkmark' },
  { name: 'md', value: 16, usage: 'Default size: breadcrumb, avatar fallback, alerts' },
];

// ---------- helpers ----------

export function contrast(fg, bg) {
  const lum = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const [a, b] = [lum(fg), lum(bg)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function buildCss() {
  const L = [];
  const color = (n, v) => L.push(`  --color-${n}: ${v};`);
  L.push('/* Mono DS design tokens.');
  L.push('   Generated by scripts/build-tokens.mjs from src/lib/tokens.mjs. Do not edit by hand. */');
  L.push(':root {');
  L.push('  /* Color: core */');
  colors.core.forEach((c) => color(c.name, c.value));
  L.push('', '  /* Color: status (fill, hover, subtle = 5% over neutral) */');
  colors.status.forEach((c) => { color(c.name, c.value); color(`${c.name}-hover`, c.hover); color(`${c.name}-subtle`, c.subtle); });
  L.push('', '  /* Color: other */');
  colors.other.forEach((c) => color(c.name, c.value));
  L.push('', '  /* Typography */', `  --font-mono: ${typography.family.stack};`);
  typography.weights.forEach((w) => L.push(`  --font-weight-${w.name}: ${w.value};`));
  typography.scale.forEach((t) => L.push(`  --text-${t.name}: ${t.size}px;`, `  --leading-${t.name}: ${t.line}px;`));
  L.push('', '  /* Spacing (named by pixel value, on a 4px grid except 2) */');
  spacing.forEach((s) => L.push(`  --space-${s.value}: ${s.value}px;`));
  L.push('', '  /* Radius */');
  radius.forEach((r) => L.push(`  --radius-${r.name}: ${r.value}px;`));
  L.push('', '  /* Border */');
  border.widths.forEach((b) => L.push(`  --border-width${b.name === 'default' ? '' : '-' + b.name}: ${b.value}px;`));
  L.push(`  --focus-ring-width: ${border.focus.width}px;`, `  --focus-ring-offset: ${border.focus.offset}px;`, `  --focus-ring-color: var(--color-${border.focus.color});`);
  L.push('', '  /* Motion */');
  motion.forEach((m) => { L.push(`  --duration-${m.name}: ${m.value};`); if (m.easing) L.push(`  --ease-${m.name}: ${m.easing};`); });
  L.push('', '  /* Icon size */');
  icons.forEach((i) => L.push(`  --icon-${i.name}: ${i.value}px;`));
  L.push('}', '');
  return L.join('\n');
}

export function buildTailwind() {
  const names = [...colors.core, ...colors.other].map((c) => c.name);
  colors.status.forEach((c) => names.push(c.name, `${c.name}-hover`, `${c.name}-subtle`));
  const q = (s) => (/^[a-z]+$/.test(s) ? s : `'${s}'`);
  return [
    '// tailwind.config.mjs (proposal, not applied yet)',
    'theme: {',
    '  extend: {',
    '    colors: {',
    ...names.map((n) => `      ${q(n)}: 'var(--color-${n})',`),
    '    },',
    '    borderRadius: {',
    ...radius.map((r) => `      ${r.name}: '${r.value}px',`),
    '    },',
    '    fontSize: {',
    ...typography.scale.map((t) => `      ${q(t.name)}: ['${t.size}px', '${t.line}px'],`),
    '    },',
    '    transitionDuration: {',
    ...motion.filter((m) => !m.easing).map((m) => `      ${m.name}: '${m.value}',`),
    '    },',
    '  },',
    '},',
  ].join('\n');
}
