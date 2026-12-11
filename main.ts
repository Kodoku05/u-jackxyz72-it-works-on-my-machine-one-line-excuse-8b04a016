import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = 'It works on my machine because my .env has DEMO_MODE=please, my clock is seven hours optimistic, and my cache hid the bug until 9:04, when the CTO clicked Pay twice.';

const length = [...excuse].length;
if (length < 1 || length > 200 || !excuse.trim() || /[\r\n\u0085\u2028\u2029]/u.test(excuse)) {
  throw new Error('Entry must be one nonblank line of 1–200 code points.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
