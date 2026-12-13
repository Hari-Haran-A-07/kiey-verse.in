import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { cn, getAssetPath } from './utils.ts';

describe('cn', () => {
  it('merges conditional and conflicting Tailwind classes', () => {
    assert.equal(cn('px-4 py-2', false && 'hidden', 'px-6'), 'py-2 px-6');
  });
});

describe('getAssetPath', () => {
  it('preserves external, data, and blob URLs unchanged', () => {
    assert.equal(getAssetPath('https://kieyverse.in/logo.png'), 'https://kieyverse.in/logo.png');
    assert.equal(getAssetPath('http://example.com/a.png'), 'http://example.com/a.png');
    assert.equal(getAssetPath('data:image/png;base64,abc'), 'data:image/png;base64,abc');
    assert.equal(getAssetPath('blob:https://kieyverse.in/123'), 'blob:https://kieyverse.in/123');
  });

  it('returns empty string for empty input and normalizes leading slash', () => {
    assert.equal(getAssetPath(''), '');
    assert.equal(getAssetPath('logo.png'), '/logo.png');
    assert.equal(getAssetPath('/logo.png'), '/logo.png');
  });
});
