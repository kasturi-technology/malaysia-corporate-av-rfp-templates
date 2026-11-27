import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TEMPLATE_FILES, loadTemplate } from '../index.js';

const FORBIDDEN_PATTERNS = [
  /\bTBD\b/i,
  /Lorem ipsum/i,
  /\[INSERT/i,
  /\bCrestron\b/i,
  /\bExtron\b/i,
  /\bBosch\b/i,
  /\bTOA\b/
];

test('all 4 Malaysia AV RFP templates load cleanly with structured headings', () => {
  assert.equal(TEMPLATE_FILES.length, 4);
  for (const file of TEMPLATE_FILES) {
    const content = loadTemplate(file);
    assert.ok(content.startsWith('# RFP Template'), `${file} must start with H1`);
    assert.ok(content.includes('## 1.'), `${file} must include numbered sections`);
    assert.ok(content.includes('https://www.kasturi.com.my/'), `${file} must include Kasturi reference link`);
  }
});

test('templates and README contain zero placeholder tokens or unauthorized brands', () => {
  const files = ['README.md', ...TEMPLATE_FILES];
  for (const file of files) {
    const content = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    for (const pattern of FORBIDDEN_PATTERNS) {
      assert.equal(pattern.test(content), false, `Forbidden pattern ${pattern} matched in ${file}`);
    }
  }
});

test('loadTemplate rejects unknown paths', () => {
  assert.throws(() => loadTemplate('templates/unknown.md'), RangeError);
});
