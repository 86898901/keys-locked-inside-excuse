const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'We figured you had a spare set when you patted your pocket and said “Got ’em” to a box of Tic Tacs.\n';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry);
process.stdout.write(entry);
