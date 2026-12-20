// A toddler negotiating bedtime, in at most 120 characters.
// The feet are tired; the rest of the negotiator is wide awake.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I'm sleepy in my feet, not my eyes, so my feet can go to bed and I'll stay up.";

if (line.includes('\n')) throw new Error('the negotiation must be one line');
if (line.length > 120) throw new Error(`the toddler rambled: ${line.length} characters, gate is 120`);
if (line.length < 30) throw new Error('the negotiation ended suspiciously fast');
if (!/sleepy|bed/i.test(line)) throw new Error('the toddler forgot bedtime');
if (line !== line.trim()) throw new Error('the line left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the toddler stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the toddler never finished the sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`toddler negotiation handed in (${line.length}/120 characters):`);
console.log(line);
