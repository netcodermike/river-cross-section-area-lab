import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sectionAreas } from './app.mjs';

test('unequal station gaps give independently weighted rectangle estimates', () => {
  assert.deepEqual(sectionAreas([[0, 0], [2, 2], [5, 4], [10, 0]]), { left: 26, right: 16, trapezoid: 21 });
});

test('adding a sample on the interpolated bed preserves trapezoid area', () => {
  const original = sectionAreas([[0, 0], [4, 6], [10, 0]]);
  const inserted = sectionAreas([[0, 0], [2, 3], [4, 6], [10, 0]]);
  assert.equal(original.trapezoid, 30);
  assert.equal(inserted.trapezoid, original.trapezoid);
  assert.notEqual(inserted.left, original.left);
});

test('duplicate offsets, negative depths, and one-station transects are rejected', () => {
  for (const points of [[[0, 0], [0, 3]], [[0, 0], [4, -1]], [[0, 0]]]) {
    assert.throws(() => sectionAreas(points), RangeError);
  }
});
