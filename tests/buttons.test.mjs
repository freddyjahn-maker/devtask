import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const css=readFileSync(new URL('../styles.css',import.meta.url),'utf8');

test('los botones principales y secundarios usan tonos violetas',()=>{
  assert.match(css,/button\{background:#6f42c1;color:white/);
  assert.match(css,/button\.secondary\{background:#5a35a0;color:white\}/);
});
