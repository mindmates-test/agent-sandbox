const assert = require('node:assert');
const { average } = require('./average');
assert.strictEqual(average([]), null);
assert.strictEqual(average([5]), 5);
assert.strictEqual(average([1, 2, 3, 4]), 2.5);
assert.strictEqual(average([-1, 1]), 0);
console.log('ok');
