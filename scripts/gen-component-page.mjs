// Generates src/pages/components/<slug>.astro from scripts/pages/<slug>.mjs
// Usage: node scripts/gen-component-page.mjs alert-dialog
// The <style> and <script> tail is copied from src/pages/components/checkbox.astro so every page behaves the same.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!slug) { console.error('usage: node scripts/gen-component-page.mjs <slug>'); process.exit(1); }
const spec = (await import(pathToFileURL(path.join(root, 'scripts/pages', `${slug}.mjs`)).href)).default;

const C = { tag: '#55CFFF', prop: '#6F42C1', eq: '#E36209', str: '#FFFFFF', kw: '#EF4444', mod: '#22C55E' };
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
const span = (c, t) => `<span style="color:${c};">${t}</span>`;

// Tiny JSX highlighter, same colors as the existing pages.
function highlight(code) {
  const out = [];
  for (const line of code.split('\n')) {
    const imp = line.match(/^import (\{.*\}) from ("[^"]*")$/);
    if (imp) { out.push(`${span(C.kw, 'import')} ${esc(imp[1])} ${span(C.kw, 'from')} ${span(C.mod, esc(imp[2]))}`); continue; }
    if (line === 'import {') { out.push(`${span(C.kw, 'import')} ${esc('{')}`); continue; }
    const from = line.match(/^\} from ("[^"]*")$/);
    if (from) { out.push(`${esc('}')} ${span(C.kw, 'from')} ${span(C.mod, esc(from[1]))}`); continue; }
    let html = '', i = 0;
    while (i < line.length) {
      if (line[i] === '<') {
        const m = line.slice(i).match(/^<\/?[A-Za-z][\w.]*/);
        if (!m) { html += esc(line[i]); i++; continue; }
        html += span(C.tag, esc(m[0])); i += m[0].length;
        // inside the tag until '>'
        while (i < line.length && line[i] !== '>') {
          const rest = line.slice(i);
          let t;
          if ((t = rest.match(/^\s+/))) { html += t[0]; i += t[0].length; }
          else if ((t = rest.match(/^\/(?=>)/))) { html += span(C.tag, '/'); i += 1; }
          else if ((t = rest.match(/^[A-Za-z][\w-]*/))) { html += span(C.prop, esc(t[0])); i += t[0].length; }
          else if (rest[0] === '=') { html += span(C.eq, '='); i++; }
          else if ((t = rest.match(/^"[^"]*"/))) { html += span(C.str, esc(t[0])); i += t[0].length; }
          else if ((t = rest.match(/^\{[^}]*\}/))) { html += span(C.str, esc(t[0])); i += t[0].length; }
          else { html += esc(rest[0]); i++; }
        }
        if (i < line.length) { html += span(C.tag, '&gt;'); i++; }
      } else { html += esc(line[i]); i++; }
    }
    out.push(html);
  }
  return out.join('\n');
}

const copyIcon = '<svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor"><path d="M28,10V28H10V10H28m0-2H10a2,2,0,0,0-2,2V28a2,2,0,0,0,2,2H28a2,2,0,0,0,2-2V10a2,2,0,0,0-2-2Z"/><path d="M4,18H2V4A2,2,0,0,1,4,2H18V4H4Z"/></svg>';
const tabBtn = (id, tab, label, active) => `<button onclick="show('${id}','${tab}',this)" class="preview-tab font-mono font-medium" style="font-size:14px; line-height:20px; padding:8px 12px; border-radius:8px; background:${active ? '#2A2A2A' : 'transparent'}; color:${active ? '#FFFFFF' : '#A0A0A0'}; border:none; cursor:pointer;">${label}</button>`;

function previewBlock(ex, key) {
  const wrap = ex.fullWidth ? 'display:block;' : ex.wide ? 'display:flex; align-items:center; overflow-x:auto;' : 'display:flex; align-items:center; justify-content:center;';
  return `      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <div style="display:flex; gap:4px;">
          ${tabBtn(key, 'preview', 'Preview', true)}
          ${tabBtn(key, 'code', 'Code', false)}
        </div>
        <button onclick="copySection('${key}', this)" class="copy-btn" style="color:#A0A0A0; background:none; border:none; cursor:pointer; display:flex; padding:0;" aria-label="Copy">${copyIcon}</button>
      </div>
      <div id="${key}-preview" class="preview-box" style="border:1px solid #2A2A2A; background:#121212; border-radius:8px; ${wrap}">
${ex.wide ? `        <div style="margin:0 auto; flex:none;"><${ex.preview} client:load /></div>` : `        <${ex.preview} client:load />`}
      </div>
      <pre id="${key}-code" class="hidden code-block font-mono overflow-x-auto" style="border:1px solid #2A2A2A; background:#121212; border-radius:8px; font-size:14px; line-height:20px; margin:0; padding:24px; color:#FFFFFF;"><code>${highlight(ex.code)}</code></pre>`;
}

const [first, ...rest] = spec.examples;
const sections = [
  { id: 'installation', title: 'Installation' },
  { id: 'usage', title: 'Usage' },
  { id: 'examples', title: 'Examples', sub: spec.examples.map((e) => ({ id: e.id, title: e.title })) },
  { id: 'anatomy', title: 'Anatomy' },
  { id: 'props', title: 'Props' },
];

const pkgLine = (cmd) => cmd;
const codeBox = (inner, mb) => `    <div style="border:1px solid #2A2A2A; background:#121212; border-radius:8px; overflow:hidden;${mb ? ' margin-bottom:8px;' : ''}">
      <div style="display:flex; justify-content:flex-end; border-bottom:1px solid #2A2A2A; padding:8px 16px;">
        <button class="copy-btn" style="color:#A0A0A0; background:none; border:none; cursor:pointer; display:flex;" aria-label="Copy">${copyIcon}</button>
      </div>
      <pre class="font-mono overflow-x-auto" style="padding:20px 24px; font-size:14px; line-height:20px; margin:0; color:#FFFFFF;"><code>${inner}</code></pre>
    </div>`;
const numbered = (code) => highlight(code).split('\n').map((l, i) => `<span style="color:#A0A0A0; user-select:none; display:inline-block; min-width:2ch; text-align:right; margin-right:16px;">${i + 1}</span>${l}`).join('\n');

const tpl = fs.readFileSync(path.join(root, 'src/pages/components/checkbox.astro'), 'utf8');
const tail = tpl.slice(tpl.indexOf('<style>')).replace(/add checkbox/g, `add ${slug}`);

const propTable = (t, i0) => `    <h3 class="font-mono font-medium text-[#A0A0A0]" style="font-size:12px; line-height:20px; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:12px;">${t.name}</h3>
    <div style="border:1px solid #2A2A2A; border-radius:8px; overflow:hidden; margin-bottom:24px;">
      <table class="w-full font-mono" style="font-size:12px; line-height:20px; border-collapse:collapse;">
        <thead><tr style="border-bottom:1px solid #2A2A2A;">
          <th class="text-left text-[#A0A0A0] font-medium" style="padding:12px 16px;">Prop</th>
          <th class="text-left text-[#A0A0A0] font-medium" style="padding:12px 16px;">Type</th>
          <th class="text-left text-[#A0A0A0] font-medium" style="padding:12px 16px;">Default</th>
        </tr></thead>
        <tbody>
${t.rows.map((r, i) => `          <tr style="${i % 2 === 0 ? 'background:#1A1A1A; ' : ''}border-bottom:1px solid #2A2A2A;"><td style="padding:12px 16px; color:#55CFFF;">${esc(r[0])}</td><td style="padding:12px 16px; color:#A0A0A0;">${esc(r[1])}</td><td style="padding:12px 16px; color:#A0A0A0;">${esc(r[2])}</td></tr>`).join('\n')}
        </tbody>
      </table>
    </div>`;

const page = `---
import DocsLayout from '../../layouts/DocsLayout.astro';
import {
  ${spec.examples.map((e) => e.preview).join(',\n  ')}
} from '../../components/docs/${spec.previewFile}';

const sections = ${JSON.stringify(sections, null, 2)};
---

<DocsLayout title="${spec.name}" description="${spec.short}" activeComponent="${slug}" sections={sections}>

  <h1 class="font-mono font-medium text-white" style="font-size:20px; line-height:32px; margin-bottom:4px;">${spec.name}</h1>
  <p class="font-mono text-[#A0A0A0]" style="font-size:16px; line-height:24px; font-weight:400; margin-bottom:48px;">${spec.lead}</p>

  <div id="${first.id}" style="margin-bottom:48px;">
${previewBlock(first, 't0')}
  </div>

  <section id="installation" style="margin-bottom:48px;">
    <h2 class="font-mono font-medium text-white" style="font-size:18px; line-height:32px; margin-bottom:16px;">Installation</h2>
    <div style="border:1px solid #2A2A2A; background:#121212; border-radius:8px; overflow:hidden;">
      <div style="display:flex; align-items:center; border-bottom:1px solid #2A2A2A; padding:0 16px; gap:4px;">
        <svg width="16" height="16" viewBox="0 0 32 32" fill="#A0A0A0" style="margin-right:8px; flex-shrink:0;"><path d="M6 22l8-6-8-6v12zM14 22h12v2H14z"/></svg>
        ${['npx', 'bun', 'pnpm', 'yarn'].map((p) => `<button onclick="setPkg('${p}',this)" id="pkg-${p}" class="font-mono font-medium" style="font-size:14px; line-height:20px; padding:8px 12px; background:${p === 'bun' ? '#2A2A2A' : 'transparent'}; color:${p === 'bun' ? '#FFFFFF' : '#A0A0A0'}; border:none; cursor:pointer; border-radius:8px;">${p}</button>`).join('\n        ')}
        <div style="margin-left:auto;">
          <button onclick="copyPkg()" class="copy-btn" style="color:#A0A0A0; background:none; border:none; cursor:pointer; display:flex;" aria-label="Copy">
            <svg id="pkg-icon-copy" width="16" height="16" viewBox="0 0 32 32" fill="currentColor"><path d="M28,10V28H10V10H28m0-2H10a2,2,0,0,0-2,2V28a2,2,0,0,0,2,2H28a2,2,0,0,0,2-2V10a2,2,0,0,0-2-2Z"/><path d="M4,18H2V4A2,2,0,0,1,4,2H18V4H4Z"/></svg>
            <svg id="pkg-icon-check" width="16" height="16" viewBox="0 0 32 32" fill="#22C55E" style="display:none;"><path d="M13 24L4 15l1.41-1.41L13 21.17l13.59-13.58L28 9z"/></svg>
          </button>
        </div>
      </div>
      <div style="display:flex; align-items:center; padding:12px 16px;">
        <span class="font-mono" style="color:#A0A0A0; font-size:14px; margin-right:16px; user-select:none;">1</span>
        <code id="pkg-cmd" class="font-mono" style="font-size:14px; line-height:20px;"><span style="color:#EF4444;">pnpm</span> <span style="color:#22C55E;">dlx</span> <span style="color:#55CFFF;">mono</span> <span style="color:#FFFFFF;">add ${slug}</span></code>
      </div>
    </div>
  </section>

  <section id="usage" style="margin-bottom:48px;">
    <h2 class="font-mono font-medium text-white" style="font-size:18px; line-height:32px; margin-bottom:16px;">Usage</h2>
${codeBox(numbered(spec.usageImport), true)}
${codeBox(highlight(spec.usageCode), false)}
  </section>

  <section id="examples" style="margin-bottom:48px;">
    <h2 class="font-mono font-medium text-white" style="font-size:18px; line-height:32px; margin-bottom:32px;">Examples</h2>

${spec.examples.slice(1).map((e, i, a) => `    <div id="${e.id}" style="margin-bottom:${i === a.length - 1 ? 0 : 48}px;">
      <h3 class="font-mono font-medium text-white" style="font-size:14px; line-height:20px; margin-bottom:4px;">${e.title}</h3>
      <p class="font-mono font-medium text-[#A0A0A0]" style="font-size:12px; line-height:20px; margin-bottom:16px;">${e.desc}</p>
${previewBlock(e, e.id.replace(/-/g, '_') + '_x')}
    </div>`).join('\n\n')}
  </section>

  <section id="anatomy" style="margin-bottom:48px;">
    <h2 class="font-mono font-medium text-white" style="font-size:18px; line-height:32px; margin-bottom:16px;">Anatomy</h2>
    <ul class="font-mono font-medium text-[#A0A0A0]" style="font-size:12px; line-height:20px; display:flex; flex-direction:column; gap:4px; padding-left:0; list-style:none;">
${spec.anatomy.map((a) => `      <li><span class="text-white">${a[0]}</span> - ${a[1]}</li>`).join('\n')}
    </ul>
  </section>

  <section id="props">
    <h2 class="font-mono font-medium text-white" style="font-size:18px; line-height:32px; margin-bottom:24px;">Props</h2>
${spec.props.map(propTable).join('\n')}
  </section>

</DocsLayout>

${tail}`;

const outFile = path.join(root, 'src/pages/components', `${slug}.astro`);
fs.writeFileSync(outFile, page);
console.log('wrote', path.relative(root, outFile));
