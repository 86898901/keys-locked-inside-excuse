const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('stdout, entry.txt and the README share one sentence', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'keys-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'nested', 'output');
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });

  assert.equal(stdout, readFileSync(join(outputDir, 'entry.txt'), 'utf8'));
  assert.match(stdout, /^[^.!?\r\n]+[.!?]\n$/);
  const line = stdout.slice(0, -1);
  const readme = readFileSync(join(__dirname, '..', 'README.md'), 'utf8');
  assert.ok(readme.split(/\r?\n/).includes('> ' + line));
});
