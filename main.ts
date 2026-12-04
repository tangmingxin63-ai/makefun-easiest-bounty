import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(output, 'entry.txt'), "tatterdemalion", 'utf8');
