import { writeFileSync } from 'node:fs';
import { buildCss } from '../src/lib/tokens.mjs';

writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), buildCss());
console.log('tokens.css written');
