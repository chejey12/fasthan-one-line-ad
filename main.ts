// One-line ad copy for FastHan. The whole deliverable is a single UTF-8 line
// written to the output directory, byte-identical on every execution.
import { mkdirSync, writeFileSync } from 'node:fs';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const LINE = 'PDF or image to fix? FastHan does it free in your browser, no signup, no install.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_DIR + '/entry.txt', LINE, 'utf8');
