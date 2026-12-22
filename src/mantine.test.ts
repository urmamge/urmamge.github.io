import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';

const read = (file: string) => readFileSync(resolve(import.meta.dirname, file), 'utf8');

// src/mantine.css only has the styles for what the site uses, and anything without its own would look broken.
test('every Mantine component has its styles', () => {
  const listed = new Set([...read('mantine.css').matchAll(/styles\/(\w+)\.layer\.css/g)].map(([, name]) => name));
  const files = globSync('*.layer.css', { cwd: resolve(import.meta.dirname, '../node_modules/@mantine/core/styles') });
  const styled = new Set(files.map((file) => file.replace('.layer.css', '')));
  assert.ok(styled.has('Button'), "Mantine's styles have moved, so this test needs changing");
  for (const file of globSync('**/*.tsx', { cwd: import.meta.dirname })) {
    const names = /import \{([^}]*)\} from '@mantine\/core'/.exec(read(file))?.[1].match(/\w+/g) ?? [];
    for (const name of names.filter((name) => styled.has(name))) {
      assert.ok(listed.has(name), `${file} uses ${name}, so src/mantine.css needs ${name}.layer.css`);
    }
  }
});
