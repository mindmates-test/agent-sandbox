const assert = require('assert');
const { slugify } = require('./slugify');

assert.strictEqual(slugify('Hello World!'), 'hello-world');
assert.strictEqual(slugify('  Multiple   spaces  '), 'multiple-spaces');
assert.strictEqual(slugify('Café Crème'), 'cafe-creme');
assert.strictEqual(slugify('--A_b--'), 'a-b');
assert.strictEqual(slugify(''), '');
console.log('All slugify tests passed');
