import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sectionAreas, wettedGeometry } from './app.mjs';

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

test('a representable trapezoid does not overflow when the two rectangles are added', () => {
  assert.equal(sectionAreas([[0, 1e308], [1, 1e308]]).trapezoid, 1e308);
});

test('wet geometry excludes a dry shoal and has no radius with a dry channel', () => {
  const geometry = wettedGeometry([[0, 0], [4, 3], [8, 0], [10, 0], [14, 3], [18, 0]]);
  assert.deepEqual(geometry, { surfaceWidth: 16, perimeter: 20, radius: 1.2 });
  assert.deepEqual(wettedGeometry([[0, 0], [2, 0]]), { surfaceWidth: 0, perimeter: 0, radius: null });
});
