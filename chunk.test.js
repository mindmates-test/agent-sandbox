const assert = require('node:assert');
const { chunk } = require('./chunk');
assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
assert.deepStrictEqual(chunk([], 3), []);
assert.deepStrictEqual(chunk([1, 2], 5), [[1, 2]]);
for (const bad of [0, -1, 1.5, NaN, '2', undefined]) {
  assert.throws(() => chunk([1], bad), RangeError);
}
console.log('ok');
